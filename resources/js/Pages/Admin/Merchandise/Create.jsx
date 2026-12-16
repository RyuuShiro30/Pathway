import React, { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Create() {
    const [imgError, setImgError] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        description: '',
        point_cost: '',
        image_url: '',
        stock: 0,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/admin/merchandises');
    };

    const inputClass =
        'w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#6594B1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6594B1]/20 transition';

    return (
        <AdminLayout>
            <Head title="Tambah Merchandise | Admin Pathway" />

            <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8">
                <div className="mb-6">
                    <Link
                        href="/admin/merchandises"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors"
                    >
                        <span>&larr;</span>
                        <span>Kembali ke Daftar Merchandise</span>
                    </Link>

                    <h1 className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                        Tambah Merchandise
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Tambahkan merchandise baru yang dapat ditukarkan mentor menggunakan poin.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-5 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-2xs"
                >
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">
                            Nama Merchandise <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder="Contoh: Tumbler Pathway"
                            className={inputClass}
                        />
                        {errors.name && (
                            <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">
                            Deskripsi
                        </label>
                        <textarea
                            value={data.description}
                            onChange={(e) => setData('description', e.target.value)}
                            rows="4"
                            placeholder="Masukkan deskripsi merchandise..."
                            className={inputClass}
                        />
                        {errors.description && (
                            <p className="mt-1 text-xs text-rose-600">{errors.description}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                Harga Poin <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="number"
                                min="1"
                                value={data.point_cost}
                                onChange={(e) => setData('point_cost', e.target.value)}
                                placeholder="Contoh: 100"
                                className={inputClass}
                            />
                            {errors.point_cost && (
                                <p className="mt-1 text-xs text-rose-600">{errors.point_cost}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                Stok <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="number"
                                min="0"
                                value={data.stock}
                                onChange={(e) => setData('stock', e.target.value)}
                                placeholder="Contoh: 10"
                                className={inputClass}
                            />
                            {errors.stock && (
                                <p className="mt-1 text-xs text-rose-600">{errors.stock}</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">
                            URL Gambar (Opsional)
                        </label>
                        <input
                            type="url"
                            value={data.image_url}
                            onChange={(e) => {
                                setImgError(false);
                                setData('image_url', e.target.value);
                            }}
                            placeholder="https://example.com/gambar.jpg"
                            className={inputClass}
                        />
                        {errors.image_url && (
                            <p className="mt-1 text-xs text-rose-600">{errors.image_url}</p>
                        )}
                    </div>

                    {data.image_url && !imgError && (
                        <div>
                            <p className="mb-2 text-xs font-medium text-slate-500">
                                Preview Gambar
                            </p>
                            <img
                                src={data.image_url}
                                alt="Preview merchandise"
                                onError={() => setImgError(true)}
                                className="h-28 w-28 rounded-xl border border-slate-200 bg-slate-50 object-cover"
                            />
                        </div>
                    )}

                    <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
                        <Link
                            href="/admin/merchandises"
                            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 transition"
                        >
                            Batal
                        </Link>

                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-xl bg-[#6594B1] px-5 py-2.5 text-sm font-semibold text-white shadow-2xs hover:bg-[#557F99] transition disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                        >
                            {processing ? 'Menyimpan...' : 'Simpan Merchandise'}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}