import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

const OPTION_KEYS = ['a', 'b', 'c', 'd', 'e'];

const createUid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const createEmptyQuestion = () => ({
    _uid: createUid(),
    id: null,
    question_text: '',
    options: [
        { key: 'a', text: '' },
        { key: 'b', text: '' },
        { key: 'c', text: '' },
        { key: 'd', text: '' },
    ],
    correct_option: 'a',
});

export default function Quiz({ course, material, quiz = null }) {
    const { flash } = usePage().props;

    const [title, setTitle] = useState(quiz?.title || `Evaluasi: ${material.title}`);
    const [passingScore, setPassingScore] = useState(quiz?.passing_score ?? 75);
    const [isRequired, setIsRequired] = useState(quiz ? Boolean(quiz.is_required) : true);
    const [questions, setQuestions] = useState(() => {
        if (quiz?.questions && quiz.questions.length > 0) {
            return quiz.questions.map((q) => ({
                _uid: `existing-${q.id}`,
                id: q.id,
                question_text: q.question_text || '',
                options: Array.isArray(q.options) && q.options.length >= 2
                    ? q.options.map((opt, idx) => ({
                          key: (opt.key || OPTION_KEYS[idx]).toLowerCase(),
                          text: opt.text || '',
                      }))
                    : [
                          { key: 'a', text: '' },
                          { key: 'b', text: '' },
                      ],
                correct_option: (q.correct_option || 'a').toLowerCase(),
            }));
        }

        return [createEmptyQuestion()];
    });

    const [processing, setProcessing] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [errors, setErrors] = useState({});

    const inputClass =
        'w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#6594B1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6594B1]/20 transition';

    const handleAddQuestion = () => {
        setQuestions((prev) => [...prev, createEmptyQuestion()]);
    };

    const handleRemoveQuestion = (qIndex) => {
        if (questions.length <= 1) return;
        setQuestions((prev) => prev.filter((_, idx) => idx !== qIndex));
    };

    const handleMoveQuestion = (qIndex, direction) => {
        const targetIndex = qIndex + direction;
        if (targetIndex < 0 || targetIndex >= questions.length) return;

        setQuestions((prev) => {
            const copy = [...prev];
            [copy[qIndex], copy[targetIndex]] = [copy[targetIndex], copy[qIndex]];
            return copy;
        });
    };

    const handleQuestionTextChange = (qIndex, value) => {
        setQuestions((prev) =>
            prev.map((q, idx) => (idx === qIndex ? { ...q, question_text: value } : q)),
        );
    };

    const handleCorrectOptionChange = (qIndex, key) => {
        setQuestions((prev) =>
            prev.map((q, idx) => (idx === qIndex ? { ...q, correct_option: key } : q)),
        );
    };

    const handleOptionTextChange = (qIndex, optIndex, value) => {
        setQuestions((prev) =>
            prev.map((q, idx) => {
                if (idx !== qIndex) return q;
                return {
                    ...q,
                    options: q.options.map((opt, i) =>
                        i === optIndex ? { ...opt, text: value } : opt,
                    ),
                };
            }),
        );
    };

    const handleAddOption = (qIndex) => {
        setQuestions((prev) =>
            prev.map((q, idx) => {
                if (idx !== qIndex || q.options.length >= OPTION_KEYS.length) return q;
                const nextKey = OPTION_KEYS[q.options.length];
                return {
                    ...q,
                    options: [...q.options, { key: nextKey, text: '' }],
                };
            }),
        );
    };

    const handleRemoveOption = (qIndex, optIndex) => {
        setQuestions((prev) =>
            prev.map((q, idx) => {
                if (idx !== qIndex || q.options.length <= 2) return q;

                const removedKey = q.options[optIndex].key;
                const filtered = q.options.filter((_, i) => i !== optIndex);
                const reindexed = filtered.map((opt, i) => ({
                    key: OPTION_KEYS[i],
                    text: opt.text,
                }));

                let nextCorrect = q.correct_option;
                if (q.correct_option === removedKey) {
                    nextCorrect = reindexed[0].key;
                } else {
                    const oldCorrectIdx = q.options.findIndex(
                        (opt) => opt.key === q.correct_option,
                    );
                    const newIdx =
                        oldCorrectIdx > optIndex ? oldCorrectIdx - 1 : oldCorrectIdx;
                    nextCorrect = reindexed[newIdx]?.key || reindexed[0].key;
                }

                return {
                    ...q,
                    options: reindexed,
                    correct_option: nextCorrect,
                };
            }),
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (processing) return;

        setErrors({});

        const payload = {
            title,
            passing_score: Number(passingScore),
            is_required: Boolean(isRequired),
            questions: questions.map((q) => ({
                id: q.id,
                question_text: q.question_text,
                options: q.options.map((opt) => ({
                    key: opt.key,
                    text: opt.text,
                })),
                correct_option: q.correct_option,
            })),
        };

        router.put(`/admin/materials/${material.id}/quiz`, payload, {
            preserveScroll: true,
            onStart: () => setProcessing(true),
            onError: (errs) => setErrors(errs),
            onFinish: () => setProcessing(false),
        });
    };

    const handleDeleteQuiz = () => {
        if (
            !window.confirm(
                `Hapus kuis "${quiz.title}" beserta seluruh soal dan ${quiz.attempts_count} riwayat percobaan siswa?`,
            )
        ) {
            return;
        }

        setDeleting(true);
        router.delete(`/admin/materials/${material.id}/quiz`, {
            onFinish: () => setDeleting(false),
        });
    };

    return (
        <AdminLayout>
            <Head title={`Kelola Kuis: ${material.title} | Admin`} />

            <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
                {/* Header */}
                <div>
                    <Link
                        href={`/admin/courses/${course.id}/materials`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors"
                    >
                        <span>&larr;</span>
                        <span>Kembali ke Daftar Materi</span>
                    </Link>

                    <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                                {quiz ? 'Kelola Kuis Materi' : 'Buat Kuis Materi'}
                            </h1>
                            <p className="mt-1 text-sm text-slate-500">
                                {course.title} ·{' '}
                                <span className="font-semibold text-[#6594B1]">
                                    Modul {material.sequence_order}: {material.title}
                                </span>
                            </p>
                        </div>

                        {quiz && (
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={handleDeleteQuiz}
                                className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition disabled:opacity-50 cursor-pointer"
                            >
                                {deleting ? 'Menghapus...' : 'Hapus Kuis'}
                            </button>
                        )}
                    </div>
                </div>

                {/* Flash Alert */}
                {flash?.success && (
                    <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                        <svg
                            className="h-4 w-4 shrink-0 text-emerald-600"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span>{flash.success}</span>
                    </div>
                )}

                {/* Info Riwayat Percobaan */}
                {quiz && quiz.attempts_count > 0 && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-xs leading-relaxed text-amber-800">
                        Kuis ini sudah memiliki{' '}
                        <span className="font-bold">{quiz.attempts_count} riwayat percobaan</span>{' '}
                        siswa. Perubahan pada teks soal/opsi tidak akan menghapus riwayat percobaan yang sudah tercatat.
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Pengaturan Kuis */}
                    <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs space-y-5">
                        <div>
                            <h2 className="text-base font-bold text-slate-900">
                                Pengaturan Kuis
                            </h2>
                            <p className="mt-0.5 text-xs text-slate-500">
                                Atur judul, batas nilai kelulusan (KKM), dan apakah kuis mengunci modul berikutnya.
                            </p>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                Judul Kuis <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Contoh: Evaluasi Modul 1"
                                className={inputClass}
                                required
                            />
                            {errors.title && (
                                <p className="mt-1 text-xs text-rose-600">{errors.title}</p>
                            )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    Nilai Minimal Lulus / KKM (1–100){' '}
                                    <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="number"
                                    min="1"
                                    max="100"
                                    value={passingScore}
                                    onChange={(e) => setPassingScore(e.target.value)}
                                    className={inputClass}
                                    required
                                />
                                {errors.passing_score && (
                                    <p className="mt-1 text-xs text-rose-600">
                                        {errors.passing_score}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    Aturan Akses Modul Berikutnya
                                </label>
                                <select
                                    value={isRequired ? '1' : '0'}
                                    onChange={(e) => setIsRequired(e.target.value === '1')}
                                    className={`${inputClass} cursor-pointer`}
                                >
                                    <option value="1">
                                        Wajib Lulus (kunci modul berikutnya)
                                    </option>
                                    <option value="0">
                                        Opsional / Latihan (tidak mengunci)
                                    </option>
                                </select>
                            </div>
                        </div>
                    </section>

                    {/* Daftar Soal */}
                    <section className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h2 className="text-base font-bold text-slate-900">
                                    Daftar Soal ({questions.length})
                                </h2>
                                <p className="mt-0.5 text-xs text-slate-500">
                                    Pilih tombol bulat di sebelah kiri opsi untuk menandai jawaban yang benar.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={handleAddQuestion}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-[#6594B1]/40 bg-[#E6EFF4]/60 px-3.5 py-2 text-xs font-bold text-[#4A7692] hover:bg-[#E6EFF4] transition cursor-pointer"
                            >
                                <span>+ Tambah Soal</span>
                            </button>
                        </div>

                        {errors.questions && (
                            <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                                {errors.questions}
                            </p>
                        )}

                        {questions.map((question, qIndex) => (
                            <div
                                key={question._uid}
                                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs space-y-4"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                                    <span className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                                        Soal #{qIndex + 1}
                                    </span>

                                    <div className="flex items-center gap-1.5">
                                        <button
                                            type="button"
                                            disabled={qIndex === 0}
                                            onClick={() => handleMoveQuestion(qIndex, -1)}
                                            title="Pindah ke atas"
                                            className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                                        >
                                            ↑
                                        </button>
                                        <button
                                            type="button"
                                            disabled={qIndex === questions.length - 1}
                                            onClick={() => handleMoveQuestion(qIndex, 1)}
                                            title="Pindah ke bawah"
                                            className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                                        >
                                            ↓
                                        </button>
                                        {questions.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveQuestion(qIndex)}
                                                className="rounded-lg border border-rose-200 bg-rose-50/70 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                                            >
                                                Hapus
                                            </button>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                        Pertanyaan <span className="text-rose-500">*</span>
                                    </label>
                                    <textarea
                                        rows="2"
                                        value={question.question_text}
                                        onChange={(e) =>
                                            handleQuestionTextChange(qIndex, e.target.value)
                                        }
                                        placeholder="Tulis pertanyaan pilihan ganda di sini..."
                                        className={inputClass}
                                        required
                                    />
                                    {errors[`questions.${qIndex}.question_text`] && (
                                        <p className="mt-1 text-xs text-rose-600">
                                            {errors[`questions.${qIndex}.question_text`]}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2.5">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                            Pilihan Jawaban (minimal 2, maksimal 5)
                                        </span>
                                        {question.options.length < OPTION_KEYS.length && (
                                            <button
                                                type="button"
                                                onClick={() => handleAddOption(qIndex)}
                                                className="text-xs font-semibold text-[#6594B1] hover:underline cursor-pointer"
                                            >
                                                + Tambah Pilihan
                                            </button>
                                        )}
                                    </div>

                                    {question.options.map((opt, optIndex) => {
                                        const isCorrect = question.correct_option === opt.key;
                                        return (
                                            <div key={opt.key} className="space-y-1">
                                                <div
                                                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 transition ${
                                                        isCorrect
                                                            ? 'border-emerald-300 bg-emerald-50/50'
                                                            : 'border-slate-200 bg-slate-50/40'
                                                    }`}
                                                >
                                                    <input
                                                        type="radio"
                                                        name={`correct-${question._uid}`}
                                                        checked={isCorrect}
                                                        onChange={() =>
                                                            handleCorrectOptionChange(
                                                                qIndex,
                                                                opt.key,
                                                            )
                                                        }
                                                        title="Tandai sebagai jawaban benar"
                                                        className="text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                                                    />
                                                    <span
                                                        className={`w-5 text-xs font-bold uppercase ${
                                                            isCorrect
                                                                ? 'text-emerald-700'
                                                                : 'text-slate-500'
                                                        }`}
                                                    >
                                                        {opt.key}.
                                                    </span>
                                                    <input
                                                        type="text"
                                                        value={opt.text}
                                                        onChange={(e) =>
                                                            handleOptionTextChange(
                                                                qIndex,
                                                                optIndex,
                                                                e.target.value,
                                                            )
                                                        }
                                                        placeholder={`Teks pilihan ${opt.key.toUpperCase()}`}
                                                        className="flex-1 border-0 bg-transparent px-1 py-1 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-0"
                                                        required
                                                    />
                                                    {isCorrect && (
                                                        <span className="hidden sm:inline-flex rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-700">
                                                            Benar
                                                        </span>
                                                    )}
                                                    {question.options.length > 2 && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleRemoveOption(
                                                                    qIndex,
                                                                    optIndex,
                                                                )
                                                            }
                                                            title="Hapus pilihan ini"
                                                            className="rounded-lg px-2 py-1 text-sm font-bold text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                                                        >
                                                            &times;
                                                        </button>
                                                    )}
                                                </div>

                                                {errors[
                                                    `questions.${qIndex}.options.${optIndex}.text`
                                                ] && (
                                                    <p className="pl-2 text-xs text-rose-600">
                                                        {
                                                            errors[
                                                                `questions.${qIndex}.options.${optIndex}.text`
                                                            ]
                                                        }
                                                    </p>
                                                )}
                                            </div>
                                        );
                                    })}

                                    {errors[`questions.${qIndex}.options`] && (
                                        <p className="text-xs text-rose-600">
                                            {errors[`questions.${qIndex}.options`]}
                                        </p>
                                    )}
                                    {errors[`questions.${qIndex}.correct_option`] && (
                                        <p className="text-xs text-rose-600">
                                            {errors[`questions.${qIndex}.correct_option`]}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </section>

                    {/* Footer Action */}
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
                        <button
                            type="button"
                            onClick={handleAddQuestion}
                            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                        >
                            + Tambah Soal Lagi
                        </button>

                        <div className="flex items-center gap-2.5">
                            <Link
                                href={`/admin/courses/${course.id}/materials`}
                                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 transition"
                            >
                                Batal
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-xl bg-[#6594B1] px-6 py-2.5 text-sm font-semibold text-white shadow-2xs hover:bg-[#557F99] transition disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                            >
                                {processing ? 'Menyimpan Kuis...' : 'Simpan Kuis'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}