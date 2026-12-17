import React, { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import QuizSection from './Partials/QuizSection';

function MaterialContent({ content }) {
    const [copiedIndex, setCopiedIndex] = useState(null);

    if (!content) {
        return (
            <div className="text-slate-600 text-lg leading-relaxed space-y-6">
                <p>Materi sedang disiapkan oleh mentor.</p>
            </div>
        );
    }

    const normalizedContent = content.replace(/\\n/g, '\n');

    const handleCopy = (text, idx) => {
        navigator.clipboard.writeText(text);
        setCopiedIndex(idx);
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    const decodeHtmlEntities = (str) => {
        return str
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&amp;/g, '&')
            .replace(/&quot;/g, '"')
            .replace(/&#039;/g, "'");
    };

    const isHtml = /<\/?[a-z][\s\S]*>/i.test(normalizedContent);
    if (isHtml) {
        const parts = normalizedContent.split(/(<pre[\s\S]*?<\/pre>)/gi);

        return (
            <div className="text-slate-600 text-[17px] leading-relaxed space-y-6">
                {parts.map((part, index) => {
                    if (!part || !part.trim()) return null;

                    if (/^<pre[\s\S]*<\/pre>$/i.test(part.trim())) {
                        const rawCode = part
                            .replace(/^<pre[^>]*>/i, '')
                            .replace(/<\/pre>$/i, '')
                            .replace(/^<code[^>]*>/i, '')
                            .replace(/<\/code>$/i, '');
                        const codeText = decodeHtmlEntities(rawCode).trim();

                        return (
                            <div
                                key={index}
                                className="relative group rounded-2xl bg-slate-900 text-slate-100 p-5 overflow-x-auto border border-slate-800 shadow-sm"
                            >
                                <button
                                    type="button"
                                    onClick={() => handleCopy(codeText, index)}
                                    className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition"
                                >
                                    {copiedIndex === index ? 'Tersalin!' : 'Salin'}
                                </button>
                                <pre className="font-mono text-sm leading-relaxed text-emerald-300 pr-14">
                                    <code>{codeText}</code>
                                </pre>
                            </div>
                        );
                    }

                    return (
                        <div
                            key={index}
                            className="space-y-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_h3]:font-bold [&_h3]:text-slate-900 [&_h4]:font-bold [&_h4]:text-slate-900"
                            dangerouslySetInnerHTML={{ __html: part }}
                        />
                    );
                })}
            </div>
        );
    }

    const sqlStarterRegex = /^(CREATE|SELECT|INSERT|UPDATE|DELETE|ALTER|DROP|WITH|GRANT|REVOKE|BEGIN|COMMIT|ROLLBACK)\b/i;
    const blocks = normalizedContent.trim().split(/\n\s*\n/);

    return (
        <div className="text-slate-600 text-[17px] leading-relaxed space-y-6">
            {blocks.map((block, index) => {
                const lines = block.split('\n');
                const firstLine = lines[0].trim();

                const isPureCode = sqlStarterRegex.test(firstLine);
                const hasHeadingAndCode =
                    lines.length > 1 &&
                    firstLine.endsWith(':') &&
                    sqlStarterRegex.test(lines[1].trim());

                if (isPureCode || hasHeadingAndCode) {
                    const heading = hasHeadingAndCode ? firstLine : null;
                    const codeText = hasHeadingAndCode ? lines.slice(1).join('\n') : block;

                    return (
                        <div key={index} className="space-y-2.5">
                            {heading && (
                                <p className="font-bold text-slate-800">{heading}</p>
                            )}
                            <div className="relative group rounded-2xl bg-slate-900 text-slate-100 p-5 overflow-x-auto border border-slate-800 shadow-sm">
                                <button
                                    type="button"
                                    onClick={() => handleCopy(codeText, index)}
                                    className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition"
                                >
                                    {copiedIndex === index ? 'Tersalin!' : 'Salin'}
                                </button>
                                <pre className="font-mono text-sm leading-relaxed text-emerald-300 pr-14">
                                    <code>{codeText}</code>
                                </pre>
                            </div>
                        </div>
                    );
                }

                if (lines.length > 1 && (firstLine.endsWith(':') || firstLine.endsWith('?'))) {
                    return (
                        <div key={index} className="space-y-2">
                            <h3 className="font-bold text-slate-900 text-lg">{firstLine}</h3>
                            <div className="whitespace-pre-line text-slate-600 space-y-1.5">
                                {lines.slice(1).join('\n')}
                            </div>
                        </div>
                    );
                }

                return (
                    <p key={index} className="whitespace-pre-line">
                        {block}
                    </p>
                );
            })}
        </div>
    );
}

export default function Show({ course, materials = [], dbProgress }) {
    const [modules, setModules] = useState(materials);

    const pickDefaultModuleId = (list) => {
        const unlockedUncompleted = list.find((m) => !m.is_locked && !m.is_completed);
        if (unlockedUncompleted) return unlockedUncompleted.id;

        const firstUnlocked = list.find((m) => !m.is_locked);
        return firstUnlocked ? firstUnlocked.id : (list[0]?.id || null);
    };

    const [activeModuleId, setActiveModuleId] = useState(() =>
        pickDefaultModuleId(materials),
    );

    useEffect(() => {
        if (materials && materials.length > 0) {
            setModules(materials);

            const currentActive = materials.find((m) => m.id === activeModuleId);
            // Hanya fallback jika modul belum dipilih, hilang, atau terkunci
            if (!activeModuleId || !currentActive || currentActive.is_locked) {
                setActiveModuleId(pickDefaultModuleId(materials));
            }
        }
    }, [materials]);

    const activeIndex = modules.findIndex((m) => m.id === activeModuleId);
    const activeModule = modules[activeIndex] || modules[0];
    const isFirst = activeIndex <= 0;
    const isLast = activeIndex === modules.length - 1;
    const nextModule = !isLast ? modules[activeIndex + 1] : null;

    const completedCount = modules.filter((m) => m.is_completed).length;
    const calculatedPercentage =
        modules.length > 0 ? Math.round((completedCount / modules.length) * 100) : 0;
    const progressPercentage =
        dbProgress !== undefined ? Math.round(dbProgress) : calculatedPercentage;

    const isAllCompleted =
        modules.length > 0 &&
        (modules.every((m) => Boolean(m.is_completed)) || progressPercentage >= 100);

    const hasActiveQuiz = Boolean(
        activeModule?.quiz && activeModule.quiz.questions?.length > 0,
    );
    const isQuizBlocking = Boolean(
        hasActiveQuiz &&
            activeModule.quiz.is_required &&
            !activeModule.quiz.has_passed,
    );

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [activeModuleId]);

    const handlePrevious = () => {
        if (!isFirst && !modules[activeIndex - 1]?.is_locked) {
            setActiveModuleId(modules[activeIndex - 1].id);
        }
    };

    const handleGoNextUnlocked = () => {
        if (nextModule && !nextModule.is_locked) {
            setActiveModuleId(nextModule.id);
        }
    };

    const scrollToQuiz = () => {
        document.getElementById('quiz-section')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
        });
    };

    const handleCompleteAndNext = () => {
        if (!activeModule || isQuizBlocking) return;

        router.post(
            `/courses/${course.slug}/materials/${activeModule.id}/complete`,
            {},
            {
                preserveScroll: true,
                onSuccess: () => {
                    if (!isLast && nextModule) {
                        setActiveModuleId(nextModule.id);
                    }
                },
                onError: (errors) => {
                    alert(
                        errors.quiz ||
                            errors.progress ||
                            'Gagal menyimpan progres, pastikan kamu terkoneksi ke internet.',
                    );
                },
            },
        );
    };

    const getYouTubeEmbedUrl = (url) => {
        if (!url) return null;
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        if (match && match[2].length === 11) {
            return `https://www.youtube.com/embed/${match[2]}?rel=0`;
        }
        return url;
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-20">
            <Head title={`${activeModule?.title || 'Materi'} | Pathway`} />

            {/* TOP NAVIGATION BAR */}
            <header className="fixed top-0 inset-x-0 h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50 flex items-center px-6 md:px-12">
                <div className="flex-1">
                    <Link
                        href={`/courses/${course.slug}`}
                        className="group inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
                    >
                        <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-slate-200 transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                            </svg>
                        </span>
                        Kembali ke Jendela Kelas
                    </Link>
                </div>
                <div className="flex-1 text-center hidden md:block">
                    <h2 className="text-sm font-bold text-slate-900 truncate px-4">
                        {course?.title || 'Judul Course'}
                    </h2>
                </div>
                <div className="flex-1 flex justify-end items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs uppercase">
                        {course?.instructor?.charAt(0) || 'A'}
                    </div>
                </div>
            </header>

            {/* MAIN LAYOUT */}
            <main className="pt-32 px-6 lg:px-12 max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
                {/* KOLOM KIRI: SIDEBAR INFORMASI & TIMELINE */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">
                            Progres Belajar
                        </h3>
                        <div className="flex items-baseline gap-3 mb-4">
                            <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
                                {progressPercentage}%
                            </span>
                            <span className="text-sm text-slate-500 font-medium">
                                Diselesaikan
                            </span>
                        </div>
                        <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden relative">
                            <div
                                className="absolute top-0 left-0 h-full rounded-full bg-emerald-500 transition-all duration-700 ease-out"
                                style={{ width: `${progressPercentage}%` }}
                            />
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 sticky top-32">
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">
                            Peta Modul
                        </h3>
                        <div className="ml-1">
                            {modules.map((module, index) => {
                                const isActive = activeModuleId === module.id;
                                const isCompleted = Boolean(module.is_completed);
                                const isLocked = Boolean(module.is_locked);
                                const isLastItem = index === modules.length - 1;
                                const hasQuiz = Boolean(module.quiz);

                                return (
                                    <div key={module.id} className="relative group flex">
                                        <div className="flex flex-col items-center mr-5">
                                            <span
                                                className={`relative z-10 flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full ring-4 ring-white transition-all duration-300 mt-0.5 ${
                                                    isLocked
                                                        ? 'bg-slate-200 text-slate-400'
                                                        : isActive
                                                        ? 'bg-emerald-500 scale-125 ring-emerald-50 shadow-sm'
                                                        : isCompleted
                                                        ? 'bg-emerald-500'
                                                        : 'bg-slate-300'
                                                }`}
                                            >
                                                {isLocked ? (
                                                    <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                                                        <path d="M17 10h-1V7a4 4 0 00-8 0v3H7a2 2 0 00-2 2v8a2 2 0 002 2h10a2 2 0 002-2v-8a2 2 0 00-2-2zm-6-3a2 2 0 114 0v3h-4V7z" />
                                                    </svg>
                                                ) : isCompleted && !isActive ? (
                                                    <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                    </svg>
                                                ) : isActive ? (
                                                    <span className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
                                                ) : null}
                                            </span>
                                            {!isLastItem && (
                                                <div className="w-1 bg-slate-200 h-full my-1 rounded-full" />
                                            )}
                                        </div>

                                        <div className={`w-full ${isLastItem ? '' : 'pb-8'}`}>
                                            <button
                                                type="button"
                                                disabled={isLocked}
                                                onClick={() => {
                                                    if (!isLocked) setActiveModuleId(module.id);
                                                }}
                                                className={`text-left w-full focus:outline-none transition-transform ${
                                                    isLocked
                                                        ? 'cursor-not-allowed opacity-60'
                                                        : 'cursor-pointer group-hover:translate-x-1'
                                                }`}
                                            >
                                                <h4
                                                    className={`text-[15px] leading-snug transition-colors ${
                                                        isLocked
                                                            ? 'font-medium text-slate-400'
                                                            : isActive
                                                            ? 'font-bold text-emerald-600'
                                                            : isCompleted
                                                            ? 'font-medium text-slate-500 hover:text-emerald-500'
                                                            : 'font-medium text-slate-600 hover:text-slate-900'
                                                    }`}
                                                >
                                                    {module.title}
                                                </h4>

                                                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                                    {hasQuiz && (
                                                        <span
                                                            className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                                                                module.quiz.has_passed
                                                                    ? 'bg-emerald-50 text-emerald-700'
                                                                    : module.quiz.is_required
                                                                    ? 'bg-amber-50 text-amber-700'
                                                                    : 'bg-sky-50 text-sky-700'
                                                            }`}
                                                        >
                                                            {module.quiz.has_passed
                                                                ? 'Kuis Lulus'
                                                                : module.quiz.is_required
                                                                ? 'Kuis Wajib'
                                                                : 'Kuis'}
                                                        </span>
                                                    )}
                                                    {isLocked && (
                                                        <span className="text-[11px] text-slate-400">
                                                            Terkunci
                                                        </span>
                                                    )}
                                                </div>
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* KOLOM KANAN: AREA MEMBACA KONTEN & KUIS */}
                <div className="lg:col-span-8 flex flex-col gap-8">
                    <article className="bg-white rounded-3xl p-8 md:p-16 shadow-sm border border-slate-200">
                        <div className="mb-10">
                            <span className="inline-block py-1 px-3 rounded-lg bg-emerald-50 text-emerald-600 text-xs font-bold tracking-wider uppercase mb-4">
                                {activeModule?.section_name ||
                                    `Modul ${activeIndex + 1} dari ${modules.length}`}
                            </span>
                            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">
                                {activeModule?.title}
                            </h1>
                        </div>

                        {activeModule?.content_url && (
                            <div className="mb-12 rounded-2xl overflow-hidden shadow-md border border-slate-200 aspect-video bg-slate-900">
                                <iframe
                                    className="w-full h-full"
                                    src={getYouTubeEmbedUrl(activeModule.content_url)}
                                    title="YouTube video player"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                />
                            </div>
                        )}

                        <MaterialContent content={activeModule?.content_body} />
                    </article>

                    {/* SECTION KUIS (Jika modul ini memiliki kuis) */}
                    {hasActiveQuiz && (
                        <QuizSection
                            key={activeModule.id}
                            courseSlug={course.slug}
                            materialId={activeModule.id}
                            quiz={activeModule.quiz}
                            isLast={isLast}
                            onNextModule={handleGoNextUnlocked}
                        />
                    )}

                    {/* NAVIGASI BAWAH */}
                    <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-200 gap-4">
                        <button
                            type="button"
                            onClick={handlePrevious}
                            disabled={isFirst}
                            className={`flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl border font-semibold text-sm transition-all w-full sm:w-auto ${
                                isFirst
                                    ? 'border-slate-100 text-slate-400 opacity-50 cursor-not-allowed bg-slate-50'
                                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-900 cursor-pointer'
                            }`}
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                            </svg>
                            Materi Sebelumnya
                        </button>

                        {isQuizBlocking ? (
                            <button
                                type="button"
                                onClick={scrollToQuiz}
                                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl font-semibold text-sm hover:bg-amber-100 transition-all w-full sm:w-auto cursor-pointer"
                            >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17 10h-1V7a4 4 0 00-8 0v3H7a2 2 0 00-2 2v8a2 2 0 002 2h10a2 2 0 002-2v-8a2 2 0 00-2-2zm-6-3a2 2 0 114 0v3h-4V7z" />
                                </svg>
                                Lulus Kuis untuk Lanjut
                            </button>
                        ) : !activeModule?.is_completed ? (
                            <button
                                type="button"
                                onClick={handleCompleteAndNext}
                                className="flex items-center justify-center gap-2.5 px-7 py-3.5 bg-emerald-500 text-white rounded-xl font-semibold text-sm hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/25 transition-all w-full sm:w-auto cursor-pointer"
                            >
                                {isLast ? 'Selesaikan Kelas' : 'Selesai & Lanjut'}
                                {!isLast && (
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                    </svg>
                                )}
                            </button>
                        ) : nextModule && !nextModule.is_locked ? (
                            <button
                                type="button"
                                onClick={handleGoNextUnlocked}
                                className="flex items-center justify-center gap-2.5 px-7 py-3.5 bg-emerald-500 text-white rounded-xl font-semibold text-sm hover:bg-emerald-600 transition-all w-full sm:w-auto cursor-pointer"
                            >
                                Materi Selanjutnya
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        ) : !isAllCompleted ? (
                            <span className="text-xs font-semibold text-slate-400">
                                Lengkapi kuis wajib pada modul ini
                            </span>
                        ) : null}
                    </div>
                </div>
            </main>
        </div>
    );
}