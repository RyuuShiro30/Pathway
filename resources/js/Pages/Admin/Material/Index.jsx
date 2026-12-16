import React, { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';

function MerchandiseThumbnail({ src, alt }) {
    const [hasError, setHasError] = useState(false);

    if (src && !hasError) {
        return (
            <img
                src={src}
                alt={alt}
                onError={() => setHasError(true)}
                className="h-12 w-12 shrink-0 rounded-xl border border-slate-200 bg-slate-50 object-cover"
            />
        );
    }

    return (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-100 text-slate-400">
            <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="m7.5 4.27 9 5.15" />
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5" />
                <path d="M12 22V12" />
            </svg>
        </div>
    );
}

export default function Index({ merchandises = [] }) {
    const { flash } = usePage().props;
    const [deletingId, setDeletingId] = useState(null);

    const handleDelete = (merchandise) => {
        if (!window.confirm(`Yakin ingin menghapus merchandise "${merchandise.name}"?`)) {
            return;
        }

        setDeletingId(merchandise.id);
        router.delete(`/admin/merchandises/${merchandise.id}`, {
            preserveScroll: true,
            onFinish: () => setDeletingId(null),
        });
    };

    return (
        <AdminLayout>
            <Head title="Kelola Merchandise | Admin Pathway" />

            <div className="px-4 py-6 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl space-y-6">
                    {/* Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                                Kelola Merchandise
                            </h1>
                            <p className="mt-1 text-sm text-slate-500">
                                Kelola daftar merchandise yang dapat ditukarkan mentor menggunakan poin.
                            </p>
                        </div>

                        <Link
                            href="/admin/merchandises/create"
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
                            <span>Tambah Merchandise</span>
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
                        {merchandises.length === 0 ? (
                            <div className="px-6 py-14 text-center">
                                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                                    <svg
                                        className="h-6 w-6"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="m7.5 4.27 9 5.15" />
                                        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                                        <path d="m3.3 7 8.7 5 8.7-5" />
                                        <path d="M12 22V12" />
                                    </svg>
                                </div>
                                <h2 className="text-base font-semibold text-slate-800">
                                    Belum Ada Merchandise
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    Silakan tambahkan merchandise untuk mulai menyediakan reward bagi mentor.
                                </p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left text-sm border-collapse">
                                    <thead className="border-b border-slate-200 bg-slate-50/90 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                        <tr>
                                            <th className="px-5 py-3.5 min-w-[260px]">Merchandise</th>
                                            <th className="px-5 py-3.5 whitespace-nowrap">Harga Poin</th>
                                            <th className="px-5 py-3.5 whitespace-nowrap">Stok</th>
                                            <th className="px-5 py-3.5 whitespace-nowrap">Penukaran</th>
                                            <th className="px-5 py-3.5 text-right whitespace-nowrap">Aksi</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-slate-100">
                                        {merchandises.map((merchandise) => {
                                            const hasRedeems =
                                                (merchandise.user_merchandise_count ?? 0) > 0;
                                            const isDeleting = deletingId === merchandise.id;

                                            return (
                                                <tr
                                                    key={merchandise.id}
                                                    className="hover:bg-slate-50/70 transition-colors"
                                                >
                                                    <td className="px-5 py-4">
                                                        <div className="flex items-start gap-3">
                                                            <MerchandiseThumbnail
                                                                src={merchandise.image_url}
                                                                alt={merchandise.name}
                                                            />

                                                            <div className="min-w-0">
                                                                <p className="font-semibold text-slate-800">
                                                                    {merchandise.name}
                                                                </p>
                                                                <p className="mt-1 line-clamp-2 max-w-md text-xs leading-relaxed text-slate-500">
                                                                    {merchandise.description ||
                                                                        'Tidak ada deskripsi'}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </td>

                                                    <td className="px-5 py-4 whitespace-nowrap">
                                                        <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-inset ring-amber-200/70 tabular-nums">
                                                            {Number(
                                                                merchandise.point_cost || 0,
                                                            ).toLocaleString('id-ID')}{' '}
                                                            poin
                                                        </span>
                                                    </td>

                                                    <td className="px-5 py-4 whitespace-nowrap">
                                                        <span
                                                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset tabular-nums ${
                                                                merchandise.stock > 0
                                                                    ? 'bg-emerald-50 text-emerald-700 ring-emerald-200/70'
                                                                    : 'bg-rose-50 text-rose-700 ring-rose-200/70'
                                                            }`}
                                                        >
                                                            <span
                                                                className={`h-1.5 w-1.5 rounded-full ${
                                                                    merchandise.stock > 0
                                                                        ? 'bg-emerald-500'
                                                                        : 'bg-rose-500'
                                                                }`}
                                                            />
                                                            {merchandise.stock} tersedia
                                                        </span>
                                                    </td>

                                                    <td className="px-5 py-4 whitespace-nowrap text-xs font-medium text-slate-600 tabular-nums">
                                                        {merchandise.user_merchandise_count ?? 0} kali
                                                    </td>

                                                    <td className="px-5 py-4 text-right whitespace-nowrap">
                                                        <div className="inline-flex items-center gap-1.5">
                                                            <Link
                                                                href={`/admin/merchandises/${merchandise.id}/edit`}
                                                                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                                                            >
                                                                Edit
                                                            </Link>

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    handleDelete(merchandise)
                                                                }
                                                                disabled={hasRedeems || isDeleting}
                                                                title={
                                                                    hasRedeems
                                                                        ? 'Merchandise sudah pernah ditukarkan'
                                                                        : 'Hapus merchandise'
                                                                }
                                                                className="rounded-lg border border-rose-200 bg-rose-50/80 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                                                            >
                                                                {isDeleting
                                                                    ? 'Menghapus...'
                                                                    : 'Hapus'}
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}