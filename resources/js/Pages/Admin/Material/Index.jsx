import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Index({ course, materials = [] }) {
    const { flash } = usePage().props;
    const [deletingId, setDeletingId] = useState(null);

    const handleDelete = (materi) => {
        if (!window.confirm(`Yakin ingin menghapus materi "${materi.title}"?`)) {
            return;
        }

        setDeletingId(materi.id);
        router.delete(`/admin/materials/${materi.id}`, {
            preserveScroll: true,
            onFinish: () => setDeletingId(null),
        });
    };

    return (
        <AdminLayout>
            <Head title={`Daftar Materi | ${course.title}`} />

            <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
                {/* Header */}
                <div>
                    <Link
                        href="/admin/courses"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors"
                    >
                        <span>&larr;</span>
                        <span>Kembali ke Daftar Course</span>
                    </Link>

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                                Materi Course
                            </h1>
                            <p className="mt-1 text-sm text-slate-500">
                                Mengelola materi untuk:{' '}
                                <span className="font-semibold text-[#6594B1]">
                                    {course.title}
                                </span>
                            </p>
                        </div>

                        <Link
                            href={`/admin/courses/${course.id}/materials/create`}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#6594B1] px-4 py-2.5 text-sm font-semibold text-white shadow-2xs transition hover:bg-[#557F99]"
                        >
                            <svg
                                className="h-4 w-4"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line x1="12" y1="5" x2="12" y2="19" />
                                <line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                            <span>Tambah Materi Baru</span>
                        </Link>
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

                {/* Kontainer Tabel */}
                <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm border-collapse">
                            <thead className="border-b border-slate-200 bg-slate-50/90 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                <tr>
                                    <th className="w-20 px-5 py-3.5 text-center whitespace-nowrap">
                                        Urutan
                                    </th>
                                    <th className="px-5 py-3.5 min-w-[180px]">
                                        Section
                                    </th>
                                    <th className="px-5 py-3.5 min-w-[260px]">
                                        Judul Materi
                                    </th>
                                    <th className="px-5 py-3.5 text-right whitespace-nowrap">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {materials.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan="4"
                                            className="px-6 py-12 text-center text-sm text-slate-400"
                                        >
                                            Belum ada materi untuk course ini.
                                        </td>
                                    </tr>
                                ) : (
                                    materials.map((materi) => {
                                        const quiz = materi.quiz;
                                        const hasVideo = Boolean(materi.content_url || materi.video_url);

                                        return (
                                            <tr
                                                key={materi.id}
                                                className="hover:bg-slate-50/70 transition-colors"
                                            >
                                                <td className="px-5 py-4 text-center whitespace-nowrap">
                                                    <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-lg bg-slate-100 px-2 text-xs font-bold text-slate-700 tabular-nums">
                                                        {materi.sequence_order}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4 text-xs font-medium text-slate-600">
                                                    <span className="inline-flex rounded-lg bg-slate-100/80 px-2.5 py-1 text-slate-700">
                                                        {materi.section_name}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span className="font-semibold text-slate-900">
                                                            {materi.title}
                                                        </span>

                                                        {hasVideo && (
                                                            <span className="inline-flex items-center rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-700 ring-1 ring-inset ring-sky-200/70">
                                                                Video
                                                            </span>
                                                        )}

                                                        {quiz && quiz.questions_count > 0 && (
                                                            <span
                                                                className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${
                                                                    quiz.is_required
                                                                        ? 'bg-amber-50 text-amber-700 ring-amber-200/80'
                                                                        : 'bg-emerald-50 text-emerald-700 ring-emerald-200/80'
                                                                }`}
                                                            >
                                                                {quiz.is_required ? 'Kuis Wajib' : 'Kuis Latihan'} · {quiz.questions_count} soal (KKM {quiz.passing_score})
                                                            </span>
                                                        )}

                                                        {quiz && quiz.questions_count === 0 && (
                                                            <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-inset ring-slate-200">
                                                                Kuis kosong
                                                            </span>
                                                        )}
                                                    </div>
                                                </td>

                                                <td className="px-5 py-4 text-right whitespace-nowrap">
                                                    <div className="inline-flex items-center gap-1.5">
                                                        <Link
                                                            href={`/admin/materials/${materi.id}/quiz`}
                                                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                                                                quiz && quiz.questions_count > 0
                                                                    ? 'border-emerald-200 bg-emerald-50/80 text-emerald-700 hover:bg-emerald-100'
                                                                    : 'border-amber-200 bg-amber-50/80 text-amber-700 hover:bg-amber-100'
                                                            }`}
                                                        >
                                                            {quiz ? 'Kelola Kuis' : 'Tambah Kuis'}
                                                        </Link>

                                                        <Link
                                                            href={`/admin/materials/${materi.id}/edit`}
                                                            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                                                        >
                                                            Edit
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            disabled={deletingId === materi.id}
                                                            onClick={() => handleDelete(materi)}
                                                            className="rounded-lg border border-rose-200 bg-rose-50/80 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                                                        >
                                                            {deletingId === materi.id
                                                                ? 'Menghapus...'
                                                                : 'Hapus'}
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}