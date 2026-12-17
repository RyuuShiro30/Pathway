<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CourseMaterial;
use App\Models\Quiz;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;

class AdminMaterialQuizController extends Controller
{
    public function edit(CourseMaterial $material)
    {
        $material->load([
            'course',
            'quiz' => function ($query) {
                $query->withCount('attempts')->with('questions');
            },
        ]);

        $quiz = $material->quiz;

        return Inertia::render('Admin/Material/Quiz', [
            'course' => $material->course,
            'material' => [
                'id' => $material->id,
                'section_name' => $material->section_name,
                'title' => $material->title,
                'sequence_order' => $material->sequence_order,
            ],
            'quiz' => $quiz ? [
                'id' => $quiz->id,
                'title' => $quiz->title,
                'passing_score' => (int) $quiz->passing_score,
                'is_required' => (bool) $quiz->is_required,
                'attempts_count' => (int) $quiz->attempts_count,
                'questions' => $quiz->questions->map(fn ($question) => [
                    'id' => $question->id,
                    'question_text' => $question->question_text,
                    'options' => $question->options ?? [],
                    'correct_option' => strtolower((string) $question->correct_option),
                    'sequence_order' => (int) $question->sequence_order,
                ])->values()->all(),
            ] : null,
        ]);
    }

    public function update(Request $request, CourseMaterial $material)
    {
        $validator = Validator::make(
            $request->all(),
            [
                'title' => ['required', 'string', 'max:255'],
                'passing_score' => ['required', 'integer', 'min:1', 'max:100'],
                'is_required' => ['required', 'boolean'],
                'questions' => ['required', 'array', 'min:1'],
                'questions.*.id' => ['nullable', 'integer'],
                'questions.*.question_text' => ['required', 'string'],
                'questions.*.options' => ['required', 'array', 'min:2', 'max:5'],
                'questions.*.options.*.key' => ['required', 'string', 'max:10'],
                'questions.*.options.*.text' => ['required', 'string', 'max:1000'],
                'questions.*.correct_option' => ['required', 'string', 'max:10'],
            ],
            [
                'title.required' => 'Judul kuis wajib diisi.',
                'passing_score.required' => 'Nilai minimal lulus (KKM) wajib diisi.',
                'passing_score.min' => 'Nilai minimal lulus minimal 1.',
                'passing_score.max' => 'Nilai minimal lulus maksimal 100.',
                'questions.required' => 'Tambahkan minimal 1 soal pilihan ganda.',
                'questions.min' => 'Tambahkan minimal 1 soal pilihan ganda.',
                'questions.*.question_text.required' => 'Teks pertanyaan tidak boleh kosong.',
                'questions.*.options.min' => 'Setiap soal minimal memiliki 2 pilihan jawaban.',
                'questions.*.options.max' => 'Setiap soal maksimal memiliki 5 pilihan jawaban.',
                'questions.*.options.*.text.required' => 'Teks pilihan jawaban tidak boleh kosong.',
                'questions.*.correct_option.required' => 'Pilih satu jawaban benar.',
            ]
        );

        $validator->after(function ($validator) use ($request) {
            $questions = $request->input('questions', []);
            if (! is_array($questions)) {
                return;
            }

            foreach ($questions as $qIndex => $question) {
                $options = $question['options'] ?? [];
                $keys = collect($options)
                    ->pluck('key')
                    ->map(fn ($key) => strtolower(trim((string) $key)))
                    ->filter()
                    ->values();

                if ($keys->count() !== $keys->unique()->count()) {
                    $validator->errors()->add(
                        "questions.{$qIndex}.options",
                        'Setiap pilihan jawaban harus memiliki kunci yang berbeda.'
                    );
                }

                $correct = strtolower(trim((string) ($question['correct_option'] ?? '')));
                if (! $keys->contains($correct)) {
                    $validator->errors()->add(
                        "questions.{$qIndex}.correct_option",
                        'Jawaban benar harus cocok dengan salah satu pilihan yang ada.'
                    );
                }
            }
        });

        $validated = $validator->validate();

        DB::transaction(function () use ($material, $validated) {
            $quiz = Quiz::updateOrCreate(
                ['course_material_id' => $material->id],
                [
                    'title' => trim($validated['title']),
                    'passing_score' => (int) $validated['passing_score'],
                    'is_required' => (bool) $validated['is_required'],
                ]
            );

            $keptQuestionIds = [];

            foreach (array_values($validated['questions']) as $index => $questionData) {
                $normalizedOptions = collect($questionData['options'])
                    ->map(fn ($option) => [
                        'key' => strtolower(trim((string) $option['key'])),
                        'text' => trim((string) $option['text']),
                    ])
                    ->values()
                    ->all();

                $payload = [
                    'question_text' => trim($questionData['question_text']),
                    'options' => $normalizedOptions,
                    'correct_option' => strtolower(trim((string) $questionData['correct_option'])),
                    'sequence_order' => $index + 1,
                ];

                $existing = ! empty($questionData['id'])
                    ? $quiz->questions()->whereKey($questionData['id'])->first()
                    : null;

                if ($existing) {
                    $existing->update($payload);
                    $keptQuestionIds[] = $existing->id;
                } else {
                    $created = $quiz->questions()->create($payload);
                    $keptQuestionIds[] = $created->id;
                }
            }

            $quiz->questions()->whereNotIn('id', $keptQuestionIds)->delete();
        });

        return redirect()
            ->route('admin.materials.quiz.edit', $material->id)
            ->with('success', 'Kuis dan daftar soal berhasil disimpan.');
    }

    public function destroy(CourseMaterial $material)
    {
        $material->quiz?->delete();

        return redirect()
            ->route('admin.courses.materials.index', $material->course_id)
            ->with('success', 'Kuis berhasil dihapus dari materi.');
    }
}