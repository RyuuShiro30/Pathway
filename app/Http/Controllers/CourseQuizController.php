<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\CourseMaterial;
use App\Models\QuizAttempt;
use App\Models\UserEnrollment;
use App\Models\UserProgress;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class CourseQuizController extends Controller
{
    public function submit(Request $request, string $slug, $materialId)
    {
        $course = Course::where('slug', $slug)
            ->where('is_published', true)
            ->firstOrFail();

        $user = Auth::user();

        $enrollment = UserEnrollment::where('user_id', $user->id)
            ->where('course_id', $course->id)
            ->firstOrFail();

        $orderedMaterials = $course->courseMaterials()
            ->with(['quiz.questions'])
            ->orderBy('sequence_order')
            ->orderBy('id')
            ->get();

        $targetMaterial = $orderedMaterials->firstWhere('id', (int) $materialId);
        abort_unless($targetMaterial instanceof CourseMaterial, 404);

        $quiz = $targetMaterial->quiz;
        abort_if(! $quiz || $quiz->questions->isEmpty(), 404);

        $completedMaterialIds = $enrollment->userProgress()
            ->where('is_completed', true)
            ->pluck('material_id')
            ->map(fn ($id) => (int) $id)
            ->all();

        $quizIds = $orderedMaterials->pluck('quiz.id')->filter()->all();
        $passedQuizIds = QuizAttempt::where('user_id', $user->id)
            ->whereIn('quiz_id', $quizIds)
            ->where('is_passed', true)
            ->pluck('quiz_id')
            ->map(fn ($id) => (int) $id)
            ->unique()
            ->all();

        // Pastikan modul yang kuisnya dikerjakan memang sudah terbuka
        $isUnlocked = true;
        foreach ($orderedMaterials as $item) {
            if ((int) $item->id === (int) $targetMaterial->id) {
                break;
            }

            $itemCompleted = in_array((int) $item->id, $completedMaterialIds, true);
            $hasActiveRequiredQuiz = $item->quiz
                && $item->quiz->is_required
                && $item->quiz->questions->isNotEmpty();
            $itemQuizPassed = ! $hasActiveRequiredQuiz
                || in_array((int) $item->quiz->id, $passedQuizIds, true);

            $isUnlocked = $isUnlocked && $itemCompleted && $itemQuizPassed;
        }

        if (! $isUnlocked) {
            return back()->withErrors([
                'quiz' => 'Modul ini masih terkunci. Selesaikan modul sebelumnya terlebih dahulu.',
            ]);
        }

        $validated = $request->validate([
            'answers' => ['required', 'array'],
            'answers.*' => ['required', 'string', 'max:10'],
        ], [
            'answers.required' => 'Silakan jawab semua soal terlebih dahulu.',
        ]);

        $questions = $quiz->questions;
        $totalQuestions = $questions->count();

        $unansweredCount = $questions->filter(function ($question) use ($validated) {
            $answer = $validated['answers'][$question->id] ?? null;
            return $answer === null || trim((string) $answer) === '';
        })->count();

        if ($unansweredCount > 0) {
            return back()->withErrors([
                'answers' => "Masih ada {$unansweredCount} soal yang belum dijawab.",
            ]);
        }

        $normalizedAnswers = [];
        $correctCount = 0;

        foreach ($questions as $question) {
            $userAnswer = strtolower(trim((string) $validated['answers'][$question->id]));
            $correctOption = strtolower(trim((string) $question->correct_option));

            $normalizedAnswers[$question->id] = $userAnswer;

            if ($userAnswer === $correctOption) {
                $correctCount++;
            }
        }

        $score = (int) round(($correctCount / $totalQuestions) * 100);
        $isPassed = $score >= $quiz->passing_score;

        DB::transaction(function () use (
            $user,
            $quiz,
            $orderedMaterials,
            $targetMaterial,
            $enrollment,
            $normalizedAnswers,
            $correctCount,
            $totalQuestions,
            $score,
            $isPassed
        ) {
            QuizAttempt::create([
                'user_id' => $user->id,
                'quiz_id' => $quiz->id,
                'answers' => $normalizedAnswers,
                'correct_count' => $correctCount,
                'total_questions' => $totalQuestions,
                'score' => $score,
                'is_passed' => $isPassed,
            ]);

            if ($isPassed) {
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
            }
        });

        return back();
    }
}