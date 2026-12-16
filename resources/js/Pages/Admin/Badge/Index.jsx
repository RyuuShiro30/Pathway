import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

function BadgeThumbnail({ src, alt }) {
    const [hasError, setHasError] = useState(false);

    if (src && !hasError) {
        return (
            <img
                src={src}
                alt={alt}
                onError={() => setHasError(true)}
                className="h-10 w-10 shrink-0 rounded-xl border border-slate-200 bg-slate-50 object-cover"
            />
        );
    }

    return (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#6594B1]/20 bg-[#6594B1]/10 text-[#6594B1]">
            <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <circle cx="12" cy="8" r="6" />
                <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
            </svg>
        </div>
    );
}

export default function Index({ badges = [] }) {
    const { flash } = usePage().props;
    const [deletingId, setDeletingId] = useState(null);

    const handleDelete = (badge) => {
        if (!window.confirm(`Yakin ingin menghapus badge "${badge.name}"?`)) {
            return;
        }

        setDeletingId(badge.id);
        router.delete(`/admin/badges/${badge.id}`, {
            preserveScroll: true,
            onFinish: () => setDeletingId(null),
        });
    };

    return (
        <AdminLayout>
            <Head title="Kelola Badge | Admin Pathway" />

            <div className="px-4 py-6 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl space-y-6">
                    {/* Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                                Kelola Badge
                            </h1>
                            <p className="mt-1 text-sm text-slate-500">
                                Atur daftar lencana pencapaian yang dapat ditukarkan mentor dengan poin.
                            </p>
                        </div>

                        <Link
                            href="/admin/badges/create"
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
                            <span>Tambah Badge</span>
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
                                        <th className="px-5 py-3.5 min-w-[220px]">Badge</th>
                                        <th className="px-5 py-3.5 min-w-[260px]">Deskripsi</th>
                                        <th className="px-5 py-3.5 whitespace-nowrap">Harga Poin</th>
                                        <th className="px-5 py-3.5 whitespace-nowrap">Dimiliki</th>
                                        <th className="px-5 py-3.5 text-right whitespace-nowrap">Aksi</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">
                                    {badges.length > 0 ? (
                                        badges.map((badge) => (
                                            <tr
                                                key={badge.id}
                                                className="hover:bg-slate-50/70 transition-colors"
                                            >
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <BadgeThumbnail
                                                            src={badge.image_url}
                                                            alt={badge.name}
                                                        />
                                                        <span className="font-semibold text-slate-800">
                                                            {badge.name}
                                                        </span>
                                                    </div>
                                                </td>

                                                <td className="px-5 py-4 text-slate-600">
                                                    <p className="line-clamp-2 max-w-md leading-relaxed">
                                                        {badge.description || '-'}
                                                    </p>
                                                </td>

                                                <td className="px-5 py-4 whitespace-nowrap">
                                                    <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-inset ring-amber-200/70 tabular-nums">
                                                        {Number(badge.point_cost || 0).toLocaleString('id-ID')} poin
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4 whitespace-nowrap">
                                                    <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 tabular-nums">
                                                        {badge.user_badges_count ?? 0} mentor
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4 text-right whitespace-nowrap">
                                                    <div className="inline-flex items-center gap-1.5">
                                                        <Link
                                                            href={`/admin/badges/${badge.id}/edit`}
                                                            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                                                        >
                                                            Edit
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            disabled={deletingId === badge.id}
                                                            onClick={() => handleDelete(badge)}
                                                            className="rounded-lg border border-rose-200 bg-rose-50/80 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                                                        >
                                                            {deletingId === badge.id ? 'Menghapus...' : 'Hapus'}
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan="5"
                                                className="px-6 py-12 text-center text-sm text-slate-400"
                                            >
                                                Belum ada badge. Silakan tambah badge baru.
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