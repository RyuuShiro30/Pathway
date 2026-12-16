import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

const levelStyles = {
    beginner: 'bg-emerald-50 text-emerald-700 ring-emerald-200/70',
    intermediate: 'bg-sky-50 text-sky-700 ring-sky-200/70',
    advanced: 'bg-purple-50 text-purple-700 ring-purple-200/70',
};

export default function Index({ courses = [] }) {
    const { flash } = usePage().props;
    const [togglingId, setTogglingId] = useState(null);
    const [deletingId, setDeletingId] = useState(null);

    const handleToggleStatus = (course) => {
        setTogglingId(course.id);
        router.patch(
            `/admin/courses/${course.id}/toggle-status`,
            {},
            {
                preserveScroll: true,
                onFinish: () => setTogglingId(null),
            },
        );
    };

    const handleDelete = (course) => {
        if (!window.confirm(`Yakin ingin menghapus course "${course.title}"?`)) {
            return;
        }

        setDeletingId(course.id);
        router.delete(`/admin/courses/${course.id}`, {
            preserveScroll: true,
            onFinish: () => setDeletingId(null),
        });
    };

    return (
        <AdminLayout>
            <Head title="Kelola Course | Admin Pathway" />

            <div className="px-4 py-6 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl space-y-6">
                    {/* Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                                Kelola Course
                            </h1>
                            <p className="mt-1 text-sm text-slate-500">
                                Kelola daftar course, materi pembelajaran, serta status publikasi.
                            </p>
                        </div>

                        <Link
                            href="/admin/courses/create"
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
                            <span>Tambah Course</span>
                        </Link>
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
                                        <th className="px-5 py-3.5 min-w-[240px]">Judul Course</th>
                                        <th className="px-5 py-3.5 whitespace-nowrap">Level</th>
                                        <th className="px-5 py-3.5 whitespace-nowrap">Status</th>
                                        <th className="px-5 py-3.5 text-right whitespace-nowrap">Aksi</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">
                                    {courses.length > 0 ? (
                                        courses.map((course) => (
                                            <tr
                                                key={course.id}
                                                className="hover:bg-slate-50/70 transition-colors"
                                            >
                                                <td className="px-5 py-4">
                                                    <p className="font-semibold text-slate-800">
                                                        {course.title}
                                                    </p>
                                                    {course.description && (
                                                        <p className="mt-1 line-clamp-1 max-w-lg text-xs text-slate-500">
                                                            {course.description}
                                                        </p>
                                                    )}
                                                </td>

                                                <td className="px-5 py-4 whitespace-nowrap">
                                                    <span
                                                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${
                                                            levelStyles[course.level?.toLowerCase()] ||
                                                            'bg-slate-100 text-slate-700 ring-slate-200'
                                                        }`}
                                                    >
                                                        {course.level}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4 whitespace-nowrap">
                                                    <button
                                                        type="button"
                                                        disabled={togglingId === course.id}
                                                        onClick={() => handleToggleStatus(course)}
                                                        title="Klik untuk ubah status Published / Draft"
                                                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
                                                            course.is_published
                                                                ? 'bg-emerald-50 text-emerald-700 ring-emerald-200/80 hover:bg-emerald-100'
                                                                : 'bg-amber-50 text-amber-700 ring-amber-200/80 hover:bg-amber-100'
                                                        }`}
                                                    >
                                                        <span
                                                            className={`h-1.5 w-1.5 rounded-full ${
                                                                course.is_published
                                                                    ? 'bg-emerald-500'
                                                                    : 'bg-amber-500'
                                                            }`}
                                                        />
                                                        {togglingId === course.id
                                                            ? 'Mengubah...'
                                                            : course.is_published
                                                            ? 'Published'
                                                            : 'Draft'}
                                                    </button>
                                                </td>

                                                <td className="px-5 py-4 text-right whitespace-nowrap">
                                                    <div className="inline-flex items-center gap-1.5">
                                                        <Link
                                                            href={`/admin/courses/${course.id}/materials`}
                                                            className="rounded-lg border border-sky-200 bg-sky-50/80 px-3 py-1.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-100"
                                                        >
                                                            Kelola Materi
                                                        </Link>

                                                        <Link
                                                            href={`/admin/courses/${course.id}/edit`}
                                                            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                                                        >
                                                            Edit
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            disabled={deletingId === course.id}
                                                            onClick={() => handleDelete(course)}
                                                            className="rounded-lg border border-rose-200 bg-rose-50/80 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                                                        >
                                                            {deletingId === course.id ? 'Menghapus...' : 'Hapus'}
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan="4"
                                                className="px-6 py-12 text-center text-sm text-slate-400"
                                            >
                                                Belum ada course. Silakan tambah course baru.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}