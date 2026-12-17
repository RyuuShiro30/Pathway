import React, { useState } from 'react';
import { router } from '@inertiajs/react';

export default function QuizSection({
    courseSlug,
    materialId,
    quiz,
    isLast,
    onNextModule,
}) {
    const questions = quiz?.questions || [];
    const latestAttempt = quiz?.latest_attempt || null;

    const [answers, setAnswers] = useState({});
    const [showForm, setShowForm] = useState(!latestAttempt);
    const [processing, setProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    if (!quiz || questions.length === 0) {
        return null;
    }

    const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
    const isAllAnswered = answeredCount === questions.length;

    const handleSelectOption = (questionId, optionKey) => {
        setErrorMessage('');
        setAnswers((prev) => ({
            ...prev,
            [questionId]: optionKey,
        }));
    };

    const handleRetake = () => {
        setAnswers({});
        setErrorMessage('');
        setShowForm(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!isAllAnswered || processing) return;

        setErrorMessage('');

        router.post(
            `/courses/${courseSlug}/materials/${materialId}/quiz/submit`,
            { answers },
            {
                preserveScroll: true,
                onStart: () => setProcessing(true),
                onSuccess: () => {
                    setShowForm(false);
                    setAnswers({});
                },
                onError: (errors) => {
                    setErrorMessage(
                        errors.answers ||
                            errors.quiz ||
                            'Gagal mengirim jawaban kuis. Silakan coba lagi.',
                    );
                },
                onFinish: () => setProcessing(false),
            },
        );
    };

    return (
        <section
            id="quiz-section"
            className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm"
        >
            {/* Header Kuis */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-6">
                <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span
                            className={`inline-flex items-center rounded-lg px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
                                quiz.has_passed
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : quiz.is_required
                                    ? 'bg-amber-50 text-amber-700'
                                    : 'bg-sky-50 text-sky-700'
                            }`}
                        >
                            {quiz.has_passed
                                ? 'Lulus'
                                : quiz.is_required
                                ? 'Kuis Wajib'
                                : 'Kuis Latihan'}
                        </span>
                        <span className="text-xs font-medium text-slate-400">
                            {questions.length} Soal · Minimal nilai {quiz.passing_score}
                        </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                        {quiz.title}
                    </h2>
                </div>

                {/* Ringkasan Skor */}
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2 text-center min-w-[78px]">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Percobaan
                        </p>
                        <p className="text-base font-extrabold text-slate-800 tabular-nums">
                            {quiz.attempt_count}x
                        </p>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2 text-center min-w-[90px]">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Skor Terbaik
                        </p>
                        <p className="text-base font-extrabold text-slate-800 tabular-nums">
                            {quiz.best_score !== null ? quiz.best_score : '-'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Banner Hasil Percobaan Terakhir */}
            {latestAttempt && (
                <div
                    className={`mt-6 rounded-2xl border p-5 ${
                        latestAttempt.is_passed
                            ? 'border-emerald-200 bg-emerald-50/80 text-emerald-900'
                            : quiz.has_passed
                            ? 'border-amber-200 bg-amber-50/80 text-amber-900'
                            : 'border-rose-200 bg-rose-50/80 text-rose-900'
                    }`}
                >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <p className="text-sm font-extrabold">
                                {latestAttempt.is_passed
                                    ? 'Selamat, kamu lulus kuis!'
                                    : quiz.has_passed
                                    ? 'Hasil percobaan latihan belum mencapai KKM'
                                    : 'Belum memenuhi syarat kelulusan'}
                            </p>
                            <p className="mt-1 text-sm opacity-90">
                                Skor terakhir:{' '}
                                <span className="font-bold tabular-nums">
                                    {latestAttempt.score}/100
                                </span>{' '}
                                ({latestAttempt.correct_count}/{latestAttempt.total_questions} benar).{' '}
                                {latestAttempt.is_passed
                                    ? isLast
                                        ? 'Semua materi dan kuis ini sudah diselesaikan.'
                                        : 'Modul berikutnya sudah terbuka.'
                                    : quiz.has_passed
                                    ? `Tenang, status lulusmu tetap aman (skor terbaik: ${quiz.best_score}/100).`
                                    : `Minimal nilai ${quiz.passing_score}. Pelajari ulang materi di atas lalu coba lagi.`}
                            </p>
                        </div>

                        {!showForm && (
                            <div className="flex flex-wrap gap-2 shrink-0">
                                <button
                                    type="button"
                                    onClick={handleRetake}
                                    className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                                >
                                    {quiz.has_passed
                                        ? 'Ulangi untuk Latihan'
                                        : 'Kerjakan Ulang Kuis'}
                                </button>

                                {quiz.has_passed && !isLast && onNextModule && (
                                    <button
                                        type="button"
                                        onClick={onNextModule}
                                        className="rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-600 transition cursor-pointer"
                                    >
                                        Modul Berikutnya →
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Form Soal Pilihan Ganda */}
            {showForm && (
                <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                    {errorMessage && (
                        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
                            {errorMessage}
                        </div>
                    )}

                    {questions.map((question, qIndex) => {
                        const selected = answers[question.id] || '';
                        const options = Array.isArray(question.options)
                            ? question.options
                            : [];

                        return (
                            <div
                                key={question.id}
                                className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5"
                            >
                                <p className="text-[15px] font-bold text-slate-900 leading-relaxed">
                                    <span className="mr-2 text-[#6594B1]">
                                        {qIndex + 1}.
                                    </span>
                                    {question.question_text}
                                </p>

                                <div className="mt-4 space-y-2.5">
                                    {options.map((option) => {
                                        const isSelected = selected === option.key;

                                        return (
                                            <label
                                                key={option.key}
                                                className={`flex items-start gap-3 rounded-xl border p-3.5 text-sm transition cursor-pointer ${
                                                    isSelected
                                                        ? 'border-[#6594B1] bg-[#E6EFF4]/60 text-slate-900 font-semibold'
                                                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                                                }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name={`question-${question.id}`}
                                                    value={option.key}
                                                    checked={isSelected}
                                                    onChange={() =>
                                                        handleSelectOption(
                                                            question.id,
                                                            option.key,
                                                        )
                                                    }
                                                    className="mt-0.5 text-[#6594B1] focus:ring-[#6594B1]"
                                                />
                                                <span className="leading-relaxed">
                                                    <span className="mr-1.5 font-bold uppercase text-slate-500">
                                                        {option.key}.
                                                    </span>
                                                    {option.text}
                                                </span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                        <span className="text-xs font-semibold text-slate-500">
                            Terjawab {answeredCount} / {questions.length} soal
                        </span>

                        <div className="flex items-center gap-2.5">
                            {latestAttempt && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowForm(false);
                                        setErrorMessage('');
                                    }}
                                    className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
                                >
                                    Batal
                                </button>
                            )}

                            <button
                                type="submit"
                                disabled={!isAllAnswered || processing}
                                className="rounded-xl bg-[#6594B1] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#527E9A] transition disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                            >
                                {processing ? 'Menilai Jawaban...' : 'Kirim Jawaban'}
                            </button>
                        </div>
                    </div>
                </form>
            )}
        </section>
    );
}