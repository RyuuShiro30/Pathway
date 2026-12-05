import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import Navbar from '@/Components/Navbar';

const CARD_ACCENTS = [
    'from-[#6594B1] to-[#4A7692]',
    'from-[#4E7A96] to-[#365970]',
    'from-[#74A157] to-[#53783B]',
    'from-[#6594B1] to-[#5C6F2B]',
];

const formatCoursePrice = (price) => {
    if (price === null || price === undefined || price === '' || Number(price) === 0) {
        return 'Gratis';
    }
    if (!Number.isNaN(Number(price))) {
        return `Rp ${Number(price).toLocaleString('id-ID')}`;
    }
    return price;
};

export default function Courses({ courses = [] }) {
    const [activeCategory, setActiveCategory] = useState('Semua');
    const [searchQuery, setSearchQuery] = useState('');

    const categories = [
        'Semua',
        ...new Set(courses.map((item) => item.category).filter(Boolean)),
    ];

    const filteredCourses = courses.filter((course) => {
        const matchCategory = activeCategory === 'Semua' || course.category === activeCategory;
        const keyword = searchQuery.trim().toLowerCase();
        const matchSearch =
            !keyword ||
            course.title?.toLowerCase().includes(keyword) ||
            course.description?.toLowerCase().includes(keyword) ||
            course.category?.toLowerCase().includes(keyword);
        return matchCategory && matchSearch;
    });

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 antialiased">
            <Head title="Roadmap Belajar - Pathway" />

            <Navbar active="courses" />

            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div>
                        <span className="text-xs font-bold tracking-wider text-[#6594B1] uppercase">
                            Kurikulum Terkurasi ({courses.length} Course)
                        </span>
                        <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900">
                            Ruang Belajarmu
                        </h1>
                        <p className="mt-1.5 text-sm text-slate-500">
                            Pilih bidang minatmu dan ikuti modul pembelajaran langkah demi langkah.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        <div className="relative">
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari judul course..."
                                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-4 text-xs font-medium text-slate-700 placeholder:text-slate-400 focus:border-[#6594B1] focus:ring-[#6594B1] sm:w-56"
                            />
                            <svg
                                className="absolute top-2.5 left-3 h-4 w-4 text-slate-400"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                                />
                            </svg>
                        </div>

                        {categories.length > 1 && (
                            <div className="flex flex-wrap gap-2">
                                {categories.map((cat) => {
                                    const active = activeCategory === cat;
                                    return (
                                        <button
                                            key={cat}
                                            type="button"
                                            onClick={() => setActiveCategory(cat)}
                                            className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                                                active
                                                    ? 'bg-[#6594B1] text-white shadow-sm shadow-[#6594B1]/25'
                                                    : 'border border-slate-200 bg-white text-slate-600 hover:border-[#6594B1] hover:text-[#6594B1]'
                                            }`}
                                        >
                                            {cat}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>

                {filteredCourses.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {filteredCourses.map((course, index) => {
                            const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];
                            const totalModules =
                                course.course_materials_count ??
                                course.materials_count ??
                                course.modules_count ??
                                (Array.isArray(course.course_materials) ? course.course_materials.length : null);

                            return (
                                <Link
                                    key={course.id}
                                    href={`/courses/${course.slug}`}
                                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#6594B1]/50 hover:shadow-xl hover:shadow-slate-200/50"
                                >
                                    <div className={`relative h-36 bg-gradient-to-br ${accent} p-5 text-white`}>
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="truncate rounded-lg bg-white/20 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-xs">
                                                {course.category || 'Roadmap'}
                                            </span>
                                            <span className="shrink-0 rounded-full bg-[#91D06C] px-2.5 py-0.5 text-[11px] font-bold capitalize text-slate-900">
                                                {course.level || 'Semua Level'}
                                            </span>
                                        </div>

                                        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-white/95">
                                            {totalModules !== null && (
                                                <span>{totalModules} Modul</span>
                                            )}
                                            {totalModules !== null && course.duration && <span>•</span>}
                                            {course.duration && <span>{course.duration}</span>}
                                        </div>
                                    </div>

                                    <div className="flex flex-1 flex-col justify-between p-5">
                                        <div>
                                            <h2 className="line-clamp-2 text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#6594B1]">
                                                {course.title}
                                            </h2>
                                            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                                                {course.description ||
                                                    'Pelajari materi terstruktur langkah demi langkah sesuai roadmap.'}
                                            </p>
                                        </div>

                                        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                                            <span className="rounded-lg bg-[#EAF5E1] px-2.5 py-1 text-xs font-bold text-[#5C6F2B]">
                                                {formatCoursePrice(course.price)}
                                            </span>
                                            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#6594B1] transition-transform group-hover:translate-x-1">
                                                Pelajari
                                                <svg
                                                    className="h-4 w-4"
                                                    fill="none"
                                                    viewBox="0 0 24 24"
                                                    stroke="currentColor"
                                                    strokeWidth={2}
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        d="M9 5l7 7-7 7"
                                                    />
                                                </svg>
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                        <p className="text-sm font-medium text-slate-600">
                            {courses.length === 0
                                ? 'Belum ada course yang diterbitkan.'
                                : 'Tidak ada course yang sesuai dengan filter atau pencarianmu.'}
                        </p>
                        {courses.length > 0 && (
                            <button
                                type="button"
                                onClick={() => {
                                    setActiveCategory('Semua');
                                    setSearchQuery('');
                                }}
                                className="mt-4 cursor-pointer rounded-xl bg-[#6594B1] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#527E9A]"
                            >
                                Reset Filter
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}