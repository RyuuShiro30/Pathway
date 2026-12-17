import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Edit({ course, material, quizSummary = null, existingSections = [] }) {
    const sectionOptions = Array.from(
        new Set([...existingSections, material.section_name].filter(Boolean)),
    );
    const hasSavedSections = sectionOptions.length > 0;
    const [isNewSection, setIsNewSection] = useState(!hasSavedSections);

    const { data, setData, put, processing, errors, isDirty } = useForm({
        section_name: material.section_name || '',
        title: material.title || '',
        content: material.content || '',
        video_url: material.video_url || '',
        sequence_order: material.sequence_order ?? 1,
    });

    const handleSectionSelect = (e) => {
        const value = e.target.value;
        if (value === '__new__') {
            setIsNewSection(true);
            setData('section_name', '');
        } else {
            setIsNewSection(false);
            setData('section_name', value);
        }
    };

    const submit = (e) => {
        e.preventDefault();
        put(`/admin/materials/${material.id}`);
    };

    const inputClass =
        'w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#6594B1] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#6594B1]/20 transition';

    return (
        <AdminLayout>
            <Head title={`Edit Materi: ${material.title} | Admin`} />

            <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:px-8">
                <div className="mb-6">
                    <Link
                        href={`/admin/courses/${course.id}/materials`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors"
                    >
                        <span>&larr;</span>
                        <span>Kembali ke Daftar Materi</span>
                    </Link>

                    <h1 className="mt-2 text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                        Edit Materi: {material.title}
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Course:{' '}
                        <span className="font-semibold text-[#6594B1]">
                            {course.title}
                        </span>
                    </p>
                </div>

                {/* Pintasan Kelola Kuis */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white px-5 py-4 shadow-2xs">
                    <div>
                        <p className="text-sm font-bold text-slate-800">
                            Kuis Evaluasi Materi
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                            {quizSummary && quizSummary.questions_count > 0
                                ? `${quizSummary.title} · ${quizSummary.questions_count} soal (KKM ${quizSummary.passing_score})`
                                : 'Belum ada kuis terpasang pada materi ini.'}
                        </p>
                    </div>

                    <Link
                        href={`/admin/materials/${material.id}/quiz`}
                        className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition"
                    >
                        {quizSummary ? 'Kelola Kuis →' : 'Tambah Kuis →'}
                    </Link>
                </div>

                <form
                    onSubmit={submit}
                    className="space-y-5 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-2xs"
                >
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">
                            Nama Bagian (Section) <span className="text-rose-500">*</span>
                        </label>

                        {hasSavedSections && (
                            <select
                                value={isNewSection ? '__new__' : data.section_name}
                                onChange={handleSectionSelect}
                                className={`${inputClass} cursor-pointer ${isNewSection ? 'mb-3' : ''}`}
                            >
                                {sectionOptions.map((section, idx) => (
                                    <option key={idx} value={section}>
                                        {section}
                                    </option>
                                ))}
                                <option value="__new__">+ Buat Section Baru...</option>
                            </select>
                        )}

                        {isNewSection && (
                            <input
                                type="text"
                                value={data.section_name}
                                onChange={(e) => setData('section_name', e.target.value)}
                                className={inputClass}
                                placeholder="Contoh: Section 1: Dasar Teori"
                                required
                            />
                        )}

                        {errors.section_name && (
                            <p className="mt-1 text-xs text-rose-600">{errors.section_name}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">
                            Judul Materi <span className="text-rose-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className={inputClass}
                            required
                        />
                        {errors.title && (
                            <p className="mt-1 text-xs text-rose-600">{errors.title}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">
                            Isi Materi <span className="text-rose-500">*</span>
                        </label>
                        <textarea
                            rows="6"
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            className={inputClass}
                            required
                        />
                        {errors.content && (
                            <p className="mt-1 text-xs text-rose-600">{errors.content}</p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        <div className="md:col-span-2">
                            <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                Video URL (Opsional)
                            </label>
                            <input
                                type="url"
                                value={data.video_url}
                                onChange={(e) => setData('video_url', e.target.value)}
                                placeholder="https://www.youtube.com/watch?v=..."
                                className={inputClass}
                            />
                            {errors.video_url && (
                                <p className="mt-1 text-xs text-rose-600">{errors.video_url}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                Urutan Modul <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="number"
                                min="1"
                                value={data.sequence_order}
                                onChange={(e) => setData('sequence_order', e.target.value)}
                                className={inputClass}
                                required
                            />
                            {errors.sequence_order && (
                                <p className="mt-1 text-xs text-rose-600">
                                    {errors.sequence_order}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-slate-100">
                        <Link
                            href={`/admin/courses/${course.id}/materials`}
                            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 transition"
                        >
                            Batal
                        </Link>
                        <button
                            type="submit"
                            disabled={processing || !isDirty}
                            className="rounded-xl bg-[#6594B1] px-5 py-2.5 text-sm font-semibold text-white shadow-2xs hover:bg-[#557F99] transition disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 cursor-pointer"
                        >
                            {processing ? 'Menyimpan Perubahan...' : 'Perbarui Materi'}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}