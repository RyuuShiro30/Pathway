<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\CourseMaterial;
use App\Models\QuizAttempt;
use App\Models\UserEnrollment;
use App\Models\UserProgress;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CourseController extends Controller
{
    public function index()
    {
        $courses = Course::where('is_published', true)
            ->withCount('courseMaterials')
            ->latest()
            ->get();

        return Inertia::render('Course/Courses', [
            'courses' => $courses,
        ]);
    }

    public function show(string $slug)
    {
        $course = Course::where('slug', $slug)
            ->where('is_published', true)
            ->firstOrFail();

        $materials = $course->courseMaterials()
            ->with(['quiz' => function ($query) {
                $query->select('id', 'course_material_id', 'title', 'passing_score', 'is_required')
                    ->withCount('questions');
            }])
            ->orderBy('sequence_order')
            ->orderBy('id')
            ->paginate(5);

        return Inertia::render('Course/Window', [
            'course' => $course,
            'materials' => $materials,
        ]);
    }

    public function learn(string $slug)
    {
        $course = Course::where('slug', $slug)
            ->where('is_published', true)
            ->firstOrFail();

        $user = Auth::user();

        $enrollment = UserEnrollment::firstOrCreate([
            'user_id' => $user->id,
            'course_id' => $course->id,
        ], [
            'status' => 'in_progress',
            'progress_percentage' => 0,
            'enrolled_at' => now(),
        ]);

        // Ambil materi secara terpisah agar konten modul terkunci tidak bocor di prop course
        $orderedMaterials = $course->courseMaterials()
            ->with(['quiz.questions' => function ($query) {
                $query->select('id', 'quiz_id', 'question_text', 'options', 'sequence_order')
                    ->orderBy('sequence_order')
                    ->orderBy('id');
            }])
            ->orderBy('sequence_order')
            ->orderBy('id')
            ->get();

        $completedMaterialIds = $enrollment->userProgress()
            ->where('is_completed', true)
            ->pluck('material_id')
            ->map(fn ($id) => (int) $id)
            ->all();

        $quizIds = $orderedMaterials->pluck('quiz.id')->filter()->all();

        $attemptsByQuiz = empty($quizIds)
            ? collect()
            : QuizAttempt::where('user_id', $user->id)
                ->whereIn('quiz_id', $quizIds)
                ->orderByDesc('id')
                ->get()
                ->groupBy('quiz_id');

        $canOpenNext = true;

        $materials = $orderedMaterials->map(function ($material) use (
            $completedMaterialIds,
            $attemptsByQuiz,
            &$canOpenNext
        ) {
            $isLocked = ! $canOpenNext;
            $isCompleted = in_array((int) $material->id, $completedMaterialIds, true);

            $quizData = null;
            $hasPassedOrNoRequiredQuiz = true;

            if ($material->quiz && $material->quiz->questions->isNotEmpty()) {
                $attempts = $attemptsByQuiz->get($material->quiz->id, collect());
                $hasPassed = $attempts->contains('is_passed', true);
                $latestAttempt = $attempts->first();

                $hasPassedOrNoRequiredQuiz = ! $material->quiz->is_required || $hasPassed;

                $quizData = [
                    'id' => $material->quiz->id,
                    'title' => $material->quiz->title,
                    'passing_score' => (int) $material->quiz->passing_score,
                    'is_required' => (bool) $material->quiz->is_required,
                    'has_passed' => $hasPassed,
                    'attempt_count' => $attempts->count(),
                    'best_score' => $attempts->isNotEmpty() ? (int) $attempts->max('score') : null,
                    'latest_attempt' => $latestAttempt ? [
                        'id' => $latestAttempt->id,
                        'score' => (int) $latestAttempt->score,
                        'correct_count' => (int) $latestAttempt->correct_count,
                        'total_questions' => (int) $latestAttempt->total_questions,
                        'is_passed' => (bool) $latestAttempt->is_passed,
                        'created_at' => $latestAttempt->created_at?->toISOString(),
                    ] : null,
                    'questions' => $isLocked ? [] : $material->quiz->questions->values()->all(),
                ];
            }

            // Syarat agar modul berikutnya terbuka
            $canOpenNext = $canOpenNext && $isCompleted && $hasPassedOrNoRequiredQuiz;

            return [
                'id' => $material->id,
                'course_id' => $material->course_id,
                'section_name' => $material->section_name,
                'title' => $material->title,
                'content_url' => $isLocked ? null : $material->content_url,
                'content_body' => $isLocked ? null : $material->content_body,
                'sequence_order' => $material->sequence_order,
                'is_completed' => $isCompleted,
                'is_locked' => $isLocked,
                'quiz' => $quizData,
            ];
        })->values();

        return Inertia::render('Course/Show', [
            'course' => $course,
            'materials' => $materials,
            'dbProgress' => (float) $enrollment->progress_percentage,
        ]);
    }

    public function markAsCompleted(Request $request, string $slug, $materialId)
    {
        $course = Course::where('slug', $slug)
            ->where('is_published', true)
            ->firstOrFail();

        $user = Auth::user();

        $enrollment = UserEnrollment::where('user_id', $user->id)
            ->where('course_id', $course->id)
            ->firstOrFail();

        $orderedMaterials = $course->courseMaterials()
            ->with(['quiz' => function ($query) {
                $query->withCount('questions');
            }])
            ->orderBy('sequence_order')
            ->orderBy('id')
            ->get();

        $targetMaterial = $orderedMaterials->firstWhere('id', (int) $materialId);
        abort_unless($targetMaterial instanceof CourseMaterial, 404);

        $completedMaterialIds = $enrollment->userProgress()
            ->where('is_completed', true)
            ->pluck('material_id')
            ->map(fn ($id) => (int) $id)
            ->all();

        $quizIds = $orderedMaterials->pluck('quiz.id')->filter()->all();
        $passedQuizIds = empty($quizIds)
            ? []
            : QuizAttempt::where('user_id', $user->id)
                ->whereIn('quiz_id', $quizIds)
                ->where('is_passed', true)
                ->pluck('quiz_id')
                ->map(fn ($id) => (int) $id)
                ->unique()
                ->all();

        // 1. Cek apakah modul masih terkunci oleh modul sebelumnya
        $isUnlocked = true;
        foreach ($orderedMaterials as $item) {
            if ((int) $item->id === (int) $targetMaterial->id) {
                break;
            }

            $itemCompleted = in_array((int) $item->id, $completedMaterialIds, true);
            $hasActiveRequiredQuiz = $item->quiz
                && $item->quiz->is_required
                && $item->quiz->questions_count > 0;
            $itemQuizPassed = ! $hasActiveRequiredQuiz
                || in_array((int) $item->quiz->id, $passedQuizIds, true);

            $isUnlocked = $isUnlocked && $itemCompleted && $itemQuizPassed;
        }

        if (! $isUnlocked) {
            return back()->withErrors([
                'progress' => 'Selesaikan modul dan kuis sebelumnya terlebih dahulu.',
            ]);
        }

        // 2. Cek apakah modul ini memiliki kuis wajib yang belum lulus
        if (
            $targetMaterial->quiz
            && $targetMaterial->quiz->is_required
            && $targetMaterial->quiz->questions_count > 0
            && ! in_array((int) $targetMaterial->quiz->id, $passedQuizIds, true)
        ) {
            return back()->withErrors([
                'quiz' => 'Kamu harus lulus kuis pada modul ini sebelum melanjutkan.',
            ]);
        }

        UserProgress::updateOrCreate(
            [
                'enrollment_id' => $enrollment->id,
                'material_id' => $targetMaterial->id,
            ],
            [
                'is_completed' => true,
                'completed_at' => now(),
            ]
        );

        $totalMaterials = $orderedMaterials->count();
        $completedCount = $enrollment->userProgress()
            ->where('is_completed', true)
            ->whereIn('material_id', $orderedMaterials->pluck('id'))
            ->count();

        $percentage = $totalMaterials > 0 ? round(($completedCount / $totalMaterials) * 100, 2) : 0;
        $isFinished = $totalMaterials > 0 && $completedCount >= $totalMaterials;

        $enrollment->update([
            'progress_percentage' => $percentage,
            'status' => $isFinished ? 'completed' : 'in_progress',
            'completed_at' => $isFinished ? now() : $enrollment->completed_at,
        ]);

        return back();
    }
}