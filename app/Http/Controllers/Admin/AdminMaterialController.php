<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\CourseMaterial;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AdminMaterialController extends Controller
{
    public function index(Course $course)
    {
        $materials = $course->courseMaterials()
            ->with(['quiz' => function ($query) {
                $query->select('id', 'course_material_id', 'title', 'passing_score', 'is_required')
                    ->withCount('questions');
            }])
            ->orderBy('sequence_order')
            ->orderBy('id')
            ->get();

        return Inertia::render('Admin/Material/Index', [
            'course' => $course,
            'materials' => $materials,
        ]);
    }

    public function create(Course $course)
    {
        $nextOrder = ($course->courseMaterials()->max('sequence_order') ?? 0) + 1;

        return Inertia::render('Admin/Material/Create', [
            'course' => $course,
            'existingSections' => $this->getExistingSections($course),
            'nextOrder' => $nextOrder,
        ]);
    }

    public function store(Request $request, Course $course)
    {
        $validated = $request->validate([
            'section_name' => 'required|string|max:255',
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'video_url' => 'nullable|url',
            'sequence_order' => 'required|integer|min:1',
        ]);

        $course->courseMaterials()->create([
            'section_name' => $validated['section_name'],
            'title' => $validated['title'],
            'content_body' => $validated['content'],
            'content_url' => $validated['video_url'] ?? null,
            'sequence_order' => $validated['sequence_order'],
        ]);

        return redirect()
            ->route('admin.courses.materials.index', $course->id)
            ->with('success', 'Materi baru berhasil ditambahkan.');
    }

    public function edit(CourseMaterial $material)
    {
        $material->load([
            'course',
            'quiz' => function ($query) {
                $query->select('id', 'course_material_id', 'title', 'passing_score', 'is_required')
                    ->withCount('questions');
            },
        ]);

        $course = $material->course;

        return Inertia::render('Admin/Material/Edit', [
            'course' => $course,
            'material' => [
                'id' => $material->id,
                'section_name' => $material->section_name,
                'title' => $material->title,
                'content' => $material->content_body ?? '',
                'video_url' => $material->content_url ?? '',
                'sequence_order' => $material->sequence_order,
            ],
            'quizSummary' => $material->quiz ? [
                'id' => $material->quiz->id,
                'title' => $material->quiz->title,
                'passing_score' => (int) $material->quiz->passing_score,
                'is_required' => (bool) $material->quiz->is_required,
                'questions_count' => (int) $material->quiz->questions_count,
            ] : null,
            'existingSections' => $this->getExistingSections($course),
        ]);
    }

    public function update(Request $request, CourseMaterial $material)
    {
        $validated = $request->validate([
            'section_name' => 'required|string|max:255',
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'video_url' => 'nullable|url',
            'sequence_order' => 'required|integer|min:1',
        ]);

        $material->update([
            'section_name' => $validated['section_name'],
            'title' => $validated['title'],
            'content_body' => $validated['content'],
            'content_url' => $validated['video_url'] ?? null,
            'sequence_order' => $validated['sequence_order'],
        ]);

        return redirect()
            ->route('admin.courses.materials.index', $material->course_id)
            ->with('success', 'Materi berhasil diperbarui.');
    }

    public function destroy(CourseMaterial $material)
    {
        $courseId = $material->course_id;
        $material->delete();

        return redirect()
            ->route('admin.courses.materials.index', $courseId)
            ->with('success', 'Materi berhasil dihapus.');
    }

    private function getExistingSections(Course $course): array
    {
        return CourseMaterial::where('course_id', $course->id)
            ->whereNotNull('section_name')
            ->where('section_name', '!=', '')
            ->distinct()
            ->pluck('section_name')
            ->values()
            ->toArray();
    }
}