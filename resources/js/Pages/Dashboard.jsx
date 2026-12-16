import React, { useState } from "react";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Modal from "@/Components/Modal";

export default function Dashboard() {
    const props = usePage().props || {};
    const user = props.auth?.user;

    const lastBooking = props.lastBooking || null;
    const myCourses = props.myCourses || [];
    const completedSessions = props.completedSessions || [];
    const unresolvedCaseInquiries = props.unresolvedCaseInquiries || [];

    // Statistik dari Controller
    const courseSelesaiCount = props.courseSelesaiCount || 0;
    const modulSelesaiCount = props.modulSelesaiCount || 0;
    const sesiSelesaiCount = props.sesiSelesaiCount || 0;

    // Sinkronkan modal ulasan langsung dengan props completedSessions user yang aktif
    const pendingReviewSession =
        completedSessions.find((session) => !session.review) || null;
    const [dismissedReviewId, setDismissedReviewId] = useState(null);

    const reviewSession =
        pendingReviewSession && pendingReviewSession.id !== dismissedReviewId
            ? pendingReviewSession
            : null;

    const {
        data: reviewData,
        setData: setReviewData,
        post: postReview,
        processing: reviewProcessing,
        errors: reviewErrors,
        reset: resetReview,
    } = useForm({
        rating: 0,
        feedback: "",
    });

    const closeReviewModal = () => {
        if (reviewSession) {
            setDismissedReviewId(reviewSession.id);
        }
    };

    const submitReview = (event) => {
        event.preventDefault();

        if (!reviewSession || reviewData.rating === 0) {
            return;
        }

        const currentSessionId = reviewSession.id;

        postReview(`/sessions/${currentSessionId}/review`, {
            preserveScroll: true,
            onSuccess: () => {
                setDismissedReviewId(currentSessionId);
                resetReview();
            },
        });
    };

    const formatDateTime = (value) => {
        if (!value) return "-";

        const date = new Date(value);

        if (isNaN(date.getTime())) return value;

        return (
            new Intl.DateTimeFormat("id-ID", {
                weekday: "long",
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hourCycle: "h23",
                timeZone: "Asia/Jakarta",
            }).format(date) + " WIB"
        );
    };

    const [inquiryIndex, setInquiryIndex] = useState(0);
    const activeInquiryIndex =
        unresolvedCaseInquiries.length > 0
            ? Math.min(inquiryIndex, unresolvedCaseInquiries.length - 1)
            : 0;

    const stats = [
        {
            label: "Kelas Selesai",
            value: courseSelesaiCount,
            accent: "bg-[#E6EFF4] text-[#4A7692]",
            icon: (
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
            ),
        },
        {
            label: "Modul Selesai",
            value: modulSelesaiCount,
            accent: "bg-[#EAF5E1] text-[#5C6F2B]",
            icon: (
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
            ),
        },
        {
            label: "Sesi Bimbingan Selesai",
            value: sesiSelesaiCount,
            accent: "bg-indigo-50 text-indigo-600",
            icon: (
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                />
            ),
        },
    ];

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 antialiased">
            <Head title="Beranda - Pathway" />

            <Navbar active="dashboard" />

            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                {/* Header Sambutan */}
                <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-7">
                    <div>
                        <span className="text-xs font-bold tracking-wider text-[#6594B1] uppercase">
                            Ringkasan Aktivitas
                        </span>
                        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                            Halo, {user?.name ?? "Pembelajar"}
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Pantau progres belajarmu, jadwal mentoring terdekat, dan riwayat bimbingan dalam satu tempat.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                        <Link
                            href="/courses"
                            className="inline-flex items-center justify-center rounded-xl bg-[#6594B1] px-4 py-2.5 text-xs font-semibold text-white shadow-sm shadow-[#6594B1]/20 transition hover:bg-[#527E9A] sm:text-sm"
                        >
                            Eksplor Kelas
                        </Link>
                        <Link
                            href="/mentors"
                            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-[#6594B1] hover:text-[#6594B1] sm:text-sm"
                        >
                            Cari Mentor
                        </Link>
                    </div>
                </div>

                {/* Kartu Statistik */}
                <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition hover:border-[#6594B1]/40"
                        >
                            <div
                                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stat.accent}`}
                            >
                                <svg
                                    className="h-6 w-6"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    {stat.icon}
                                </svg>
                            </div>
                            <div>
                                <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                                    {stat.label}
                                </p>
                                <p className="mt-0.5 text-2xl font-extrabold text-slate-900">
                                    {stat.value}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Grid Utama 2 Kolom */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    {/* Kolom Kiri (8 kolom): Kelas Saya & Riwayat Mentoring */}
                    <div className="space-y-8 lg:col-span-8">
                        {/* Kelas Saya */}
                        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-7">
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <h2 className="text-lg font-bold text-slate-900">
                                        Kelas Saya
                                    </h2>
                                    <p className="mt-0.5 text-xs text-slate-500">
                                        Lanjutkan pembelajaran dari modul terakhir yang kamu buka.
                                    </p>
                                </div>
                                {myCourses.length > 0 && (
                                    <Link
                                        href="/courses"
                                        className="text-xs font-semibold text-[#6594B1] hover:underline"
                                    >
                                        Lihat Semua →
                                    </Link>
                                )}
                            </div>

                            {myCourses.length > 0 ? (
                                <div className="space-y-3.5">
                                    {myCourses.map((enrollment) => {
                                        const progress = Math.round(
                                            Number(enrollment.progress_percentage ?? 0),
                                        );
                                        const isCompleted =
                                            enrollment.status === "completed" ||
                                            progress >= 100;

                                        return (
                                            <div
                                                key={enrollment.id}
                                                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200/80 bg-[#F8FAFC]/70 p-4 transition hover:border-[#6594B1]/50 hover:bg-white hover:shadow-sm sm:flex-row sm:items-center"
                                            >
                                                <div className="w-full sm:w-2/3">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <h3 className="font-bold text-slate-900">
                                                            {enrollment.course?.title}
                                                        </h3>
                                                        <span
                                                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                                                isCompleted
                                                                    ? "bg-[#EAF5E1] text-[#5C6F2B]"
                                                                    : "bg-[#E6EFF4] text-[#4A7692]"
                                                            }`}
                                                        >
                                                            {isCompleted
                                                                ? "Selesai"
                                                                : `${progress}% Selesai`}
                                                        </span>
                                                    </div>

                                                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200/80">
                                                        <div
                                                            className={`h-full rounded-full transition-all duration-500 ${
                                                                isCompleted
                                                                    ? "bg-[#78A55A]"
                                                                    : "bg-gradient-to-r from-[#6594B1] to-[#91D06C]"
                                                            }`}
                                                            style={{
                                                                width: `${progress}%`,
                                                            }}
                                                        />
                                                    </div>
                                                </div>

                                                <Link
                                                    href={`/courses/${enrollment.course?.slug || enrollment.course_id}`}
                                                    className={`inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-xs font-semibold whitespace-nowrap transition sm:text-sm ${
                                                        isCompleted
                                                            ? "border border-slate-200 bg-white text-slate-700 hover:border-[#6594B1] hover:text-[#6594B1]"
                                                            : "bg-[#6594B1] text-white shadow-xs hover:bg-[#527E9A]"
                                                    }`}
                                                >
                                                    {isCompleted
                                                        ? "Pelajari Ulang"
                                                        : "Lanjutkan"}
                                                </Link>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-6 py-10 text-center">
                                    <p className="text-sm font-medium text-slate-600">
                                        Belum ada kelas yang sedang dipelajari.
                                    </p>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Mulai pilih roadmap pembelajaran pertamamu sekarang.
                                    </p>
                                    <Link
                                        href="/courses"
                                        className="mt-4 inline-flex items-center rounded-xl bg-[#6594B1] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#527E9A]"
                                    >
                                        Pilih Kelas
                                    </Link>
                                </div>
                            )}
                        </section>

                        {/* Riwayat Mentoring dan Rating */}
                        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-7">
                            <div className="mb-5">
                                <h2 className="text-lg font-bold text-slate-900">
                                    Riwayat Mentoring
                                </h2>
                                <p className="mt-0.5 text-xs text-slate-500">
                                    Berikan rating dan ulasan setelah sesi bimbingan selesai.
                                </p>
                            </div>

                            {completedSessions.length > 0 ? (
                                <div className="space-y-3.5">
                                    {completedSessions.map((session) => {
                                        const alreadyReviewed = Boolean(
                                            session.review,
                                        );

                                        return (
                                            <div
                                                key={session.id}
                                                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200/80 p-4 transition hover:border-slate-300 sm:flex-row sm:items-center"
                                            >
                                                <div>
                                                    <div className="flex items-center gap-2.5">
                                                        <h3 className="font-bold text-slate-900">
                                                            {session.mentor?.name ??
                                                                "Mentor"}
                                                        </h3>
                                                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                                                            Selesai
                                                        </span>
                                                    </div>
                                                    <p className="mt-1 text-xs text-slate-500">
                                                        {formatDateTime(
                                                            session.schedule_time,
                                                        )}
                                                    </p>
                                                </div>

                                                {alreadyReviewed ? (
                                                    <div className="sm:text-right">
                                                        <div className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">
                                                            <span>★</span>
                                                            <span>
                                                                {
                                                                    session.review
                                                                        .rating
                                                                }
                                                                /5 — Sudah diulas
                                                            </span>
                                                        </div>

                                                        {session.review
                                                            .status ===
                                                            "menunggu" && (
                                                            <p className="mt-1 text-[11px] font-medium text-amber-600">
                                                                Menunggu moderasi admin
                                                            </p>
                                                        )}

                                                        {session.review
                                                            .status ===
                                                            "ditolak" && (
                                                            <p className="mt-1 text-[11px] font-medium text-rose-600">
                                                                Ulasan ditolak admin
                                                            </p>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <Link
                                                        href={`/sessions/${session.id}/review`}
                                                        className="inline-flex items-center justify-center rounded-xl bg-[#6594B1] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#527E9A]"
                                                    >
                                                        Beri Rating
                                                    </Link>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-6 py-8 text-center">
                                    <p className="text-sm text-slate-500">
                                        Belum ada sesi mentoring yang selesai.
                                    </p>
                                </div>
                            )}
                        </section>
                    </div>

                    {/* Kolom Kanan (4 kolom): Jadwal Terdekat & Klarifikasi Admin */}
                    <div className="space-y-8 lg:col-span-4">
                        {/* Jadwal Terdekat */}
                        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
                            <div className="mb-4 flex items-center justify-between">
                                <h2 className="text-lg font-bold text-slate-900">
                                    Sesi Terdekat
                                </h2>
                                <Link
                                    href="/bookings"
                                    className="text-xs font-semibold text-[#6594B1] hover:underline"
                                >
                                    Semua Jadwal
                                </Link>
                            </div>

                            {lastBooking ? (
                                <div className="rounded-2xl bg-gradient-to-br from-[#6594B1] to-[#466E87] p-5 text-white shadow-sm">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-xs">
                                            Mentoring 1-on-1
                                        </span>
                                        <span
                                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                                lastBooking.status ===
                                                    "dikonfirmasi" ||
                                                lastBooking.status ===
                                                    "confirmed"
                                                    ? "bg-[#91D06C] text-slate-900"
                                                    : "bg-amber-300/90 text-slate-900"
                                            }`}
                                        >
                                            {lastBooking.status ===
                                                "dikonfirmasi" ||
                                            lastBooking.status === "confirmed"
                                                ? "Terkonfirmasi"
                                                : "Menunggu Konfirmasi"}
                                        </span>
                                    </div>

                                    <h3 className="mt-4 text-base font-bold">
                                        {lastBooking.mentor?.name ?? "Mentor"}
                                    </h3>
                                    <p className="mt-1 text-xs text-white/85">
                                        {formatDateTime(
                                            lastBooking.schedule_time,
                                        )}
                                    </p>

                                    <div className="mt-5">
                                        {(lastBooking.status ===
                                            "dikonfirmasi" ||
                                            lastBooking.status ===
                                                "confirmed") &&
                                        lastBooking.discord_link ? (
                                            <a
                                                href={lastBooking.discord_link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex w-full items-center justify-center rounded-xl bg-[#91D06C] px-4 py-2.5 text-xs font-bold text-slate-900 shadow-xs transition hover:bg-[#82C25D]"
                                            >
                                                Masuk Ruang Discord
                                            </a>
                                        ) : (
                                            <Link
                                                href="/bookings"
                                                className="flex w-full items-center justify-center rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                                            >
                                                Lihat Detail Jadwal
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <div className="rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] p-6 text-center">
                                    <p className="text-sm font-medium text-slate-600">
                                        Belum ada jadwal terdekat
                                    </p>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Jadwalkan sesi diskusi bersama mentor pilihanmu.
                                    </p>
                                    <Link
                                        href="/mentors"
                                        className="mt-4 inline-flex items-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#6594B1] hover:text-[#6594B1]"
                                    >
                                        Jadwalkan Sesi
                                    </Link>
                                </div>
                            )}
                        </section>

                        {/* Permintaan Klarifikasi Admin */}
                        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
                            <div className="mb-4">
                                <h2 className="text-lg font-bold text-slate-900">
                                    Perlu Klarifikasi Admin
                                </h2>
                                <p className="mt-0.5 text-xs text-slate-500">
                                    Permintaan klarifikasi terkait sesi mentoring yang belum terselesaikan.
                                </p>
                            </div>

                            {unresolvedCaseInquiries.length > 0 ? (
                                (() => {
                                    const recipient =
                                        unresolvedCaseInquiries[
                                            activeInquiryIndex
                                        ];
                                    const inquiry = recipient.inquiry;
                                    const session =
                                        inquiry?.unresolved_session_case
                                            ?.mentoring_session;
                                    const hasResponded =
                                        recipient.response_status ===
                                        "responded";
                                    const deadline =
                                        inquiry?.deadline_at ??
                                        inquiry?.deadline;

                                    return (
                                        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC]/60 p-4">
                                            <div className="flex items-center justify-between gap-2">
                                                <h3 className="text-sm font-bold text-slate-900">
                                                    Klarifikasi Sesi
                                                </h3>

                                                <span
                                                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                                        hasResponded
                                                            ? "bg-emerald-50 text-emerald-700"
                                                            : "bg-amber-50 text-amber-700"
                                                    }`}
                                                >
                                                    {hasResponded
                                                        ? "Sudah Merespons"
                                                        : "Belum Merespons"}
                                                </span>
                                            </div>

                                            <div className="mt-3 space-y-2 text-xs text-slate-600">
                                                <p>
                                                    <span className="font-semibold text-slate-800">
                                                        Mentor:
                                                    </span>{" "}
                                                    {session?.mentor?.name ??
                                                        "-"}
                                                </p>
                                                <p>
                                                    <span className="font-semibold text-slate-800">
                                                        Jadwal:
                                                    </span>{" "}
                                                    {formatDateTime(
                                                        session?.schedule_time,
                                                    )}
                                                </p>
                                                <p>
                                                    <span className="font-semibold text-slate-800">
                                                        Tahap:
                                                    </span>{" "}
                                                    {inquiry?.stage ?? "-"}
                                                </p>
                                                <div>
                                                    <p className="font-semibold text-slate-800">
                                                        Catatan Admin:
                                                    </p>
                                                    <p className="mt-0.5 line-clamp-3 text-slate-600">
                                                        {inquiry?.admin_note ??
                                                            "Tidak ada catatan admin."}
                                                    </p>
                                                </div>
                                                <p className="pt-1 text-[11px] text-slate-500">
                                                    Batas respons:{" "}
                                                    {formatDateTime(deadline)}
                                                </p>
                                            </div>

                                            <div className="mt-4">
                                                <Link
                                                    href={route(
                                                        "unresolved-case-inquiries.show",
                                                        recipient.id,
                                                    )}
                                                    className="inline-flex w-full items-center justify-center rounded-xl bg-[#6594B1] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#527E9A]"
                                                >
                                                    {hasResponded
                                                        ? "Lihat Detail"
                                                        : "Berikan Klarifikasi"}
                                                </Link>
                                            </div>
                                        </div>
                                    );
                                })()
                            ) : (
                                <div className="rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] p-5 text-center">
                                    <p className="text-xs text-slate-500">
                                        Tidak ada permintaan klarifikasi saat ini.
                                    </p>
                                </div>
                            )}

                            {unresolvedCaseInquiries.length > 1 && (
                                <div className="mt-4 flex items-center justify-between">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setInquiryIndex((prev) =>
                                                prev === 0
                                                    ? unresolvedCaseInquiries.length -
                                                      1
                                                    : prev - 1,
                                            )
                                        }
                                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
                                    >
                                        ← Sebelumnya
                                    </button>

                                    <span className="text-xs font-medium text-slate-500">
                                        {activeInquiryIndex + 1} /{" "}
                                        {unresolvedCaseInquiries.length}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setInquiryIndex(
                                                (prev) =>
                                                    (prev + 1) %
                                                    unresolvedCaseInquiries.length,
                                            )
                                        }
                                        className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50"
                                    >
                                        Selanjutnya →
                                    </button>
                                </div>
                            )}
                        </section>
                    </div>
                </div>
            </main>

            {/* Modal Ulasan Mentoring */}
            <Modal
                show={Boolean(reviewSession)}
                onClose={closeReviewModal}
                maxWidth="lg"
            >
                <div className="p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#6594B1] uppercase">
                                Menunggu Ulasan
                            </p>
                            <h2 className="mt-1 text-xl font-semibold text-slate-800">
                                Beri Rating dan Ulasan
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                Bagaimana pengalaman mentoring kamu bersama{" "}
                                {reviewSession?.mentor?.name ?? "Mentor"}?
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={closeReviewModal}
                            aria-label="Tutup form ulasan"
                            className="rounded-lg px-2 text-2xl leading-none text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                        >
                            &times;
                        </button>
                    </div>

                    <form onSubmit={submitReview} className="mt-6">
                        <div className="text-center">
                            <div className="flex justify-center gap-2">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() =>
                                            setReviewData("rating", star)
                                        }
                                        aria-label={`Beri rating ${star} dari 5`}
                                        aria-pressed={
                                            reviewData.rating === star
                                        }
                                        className={`text-4xl transition-all duration-200 hover:scale-110 ${
                                            star <= reviewData.rating
                                                ? "text-[#E5B94C]"
                                                : "text-slate-200 hover:text-[#E5B94C]"
                                        }`}
                                    >
                                        ★
                                    </button>
                                ))}
                            </div>

                            <p className="mt-2 text-sm text-slate-500">
                                {reviewData.rating === 0
                                    ? "Pilih jumlah bintang"
                                    : `${reviewData.rating} dari 5 bintang`}
                            </p>

                            {reviewErrors.rating && (
                                <p className="mt-2 text-sm text-red-600">
                                    {reviewErrors.rating}
                                </p>
                            )}
                        </div>

                        <div className="mt-6">
                            <label
                                htmlFor="dashboard-review-feedback"
                                className="mb-2 block text-sm font-semibold text-slate-700"
                            >
                                Ceritakan pengalaman kamu
                            </label>

                            <textarea
                                id="dashboard-review-feedback"
                                value={reviewData.feedback}
                                onChange={(event) =>
                                    setReviewData(
                                        "feedback",
                                        event.target.value,
                                    )
                                }
                                rows={4}
                                maxLength={1000}
                                placeholder="Tulis pendapat kamu tentang sesi mentoring ini..."
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm leading-6 text-slate-800 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-[#6594B1] focus:bg-white focus:ring-2 focus:ring-[#6594B1]/15"
                            />

                            {reviewErrors.feedback && (
                                <p className="mt-2 text-sm text-red-600">
                                    {reviewErrors.feedback}
                                </p>
                            )}

                            <p className="mt-1 text-right text-xs text-slate-400">
                                {reviewData.feedback.length}/1000 karakter
                            </p>
                        </div>

                        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={closeReviewModal}
                                className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                            >
                                Nanti Saja
                            </button>

                            <button
                                type="submit"
                                disabled={
                                    reviewProcessing || reviewData.rating === 0
                                }
                                className="rounded-lg bg-[#6594B1] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#56839F] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {reviewProcessing
                                    ? "Mengirim..."
                                    : "Kirim Ulasan"}
                            </button>
                        </div>
                    </form>

                    <p className="mt-4 text-center text-xs text-slate-400">
                        Ulasan akan tampil di profil mentor setelah disetujui
                        admin. Kamu bisa mengisinya nanti lewat menu notifikasi
                        "Menunggu Ulasan".
                    </p>
                </div>
            </Modal>
        </div>
    );
}