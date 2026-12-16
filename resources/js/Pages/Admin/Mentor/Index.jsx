import React, { useState } from "react";
import { Head, router, useForm, usePage } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";

export default function MentorIndex({ mentors = [], filters = {} }) {
    const { flash } = usePage().props;
    const currentStatus = filters?.status || "semua";
    const [search, setSearch] = useState(filters?.search || "");
    const [selectedMentor, setSelectedMentor] = useState(null);
    const [modalAction, setModalAction] = useState(null);

    const { data, setData, post, processing, reset, errors } = useForm({
        reason: "",
        note: "",
    });

    const {
        data: discordForm,
        setData: setDiscordField,
        patch: patchDiscord,
        processing: discordProcessing,
        errors: discordErrors,
        reset: resetDiscord,
    } = useForm({
        discord_room_link: "",
    });

    const handleFilter = (status) => {
        router.get(
            "/admin/mentors",
            { status, search },
            { preserveState: true, preserveScroll: true }
        );
    };

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(
            "/admin/mentors",
            { status: currentStatus, search },
            { preserveState: true, preserveScroll: true }
        );
    };

    const handleResetSearch = () => {
        setSearch("");
        router.get(
            "/admin/mentors",
            { status: currentStatus, search: "" },
            { preserveState: true, preserveScroll: true }
        );
    };

    const handleVerify = (mentorId, verificationStatus) => {
        router.patch(
            `/admin/mentors/${mentorId}/verify`,
            { verification_status: verificationStatus },
            { preserveScroll: true }
        );
    };

    const closeModal = () => {
        setSelectedMentor(null);
        setModalAction(null);
        reset();
        resetDiscord();
    };

    const openActionModal = (mentor, action) => {
        reset();
        setSelectedMentor(mentor);
        setModalAction(action);
    };

    const openDiscordModal = (mentor) => {
        resetDiscord();
        setDiscordField("discord_room_link", mentor.discord_room_link ?? "");
        setSelectedMentor(mentor);
        setModalAction("discord");
    };

    const submitDiscord = (e) => {
        e.preventDefault();
        if (!selectedMentor) return;

        patchDiscord(`/admin/mentors/${selectedMentor.id}/discord`, {
            preserveScroll: true,
            onSuccess: () => closeModal(),
        });
    };

    const submitAction = (e) => {
        e.preventDefault();
        if (!selectedMentor) return;

        const endpoint =
            modalAction === "suspend"
                ? `/admin/mentors/${selectedMentor.id}/suspend`
                : `/admin/mentors/${selectedMentor.id}/unsuspend`;

        post(endpoint, {
            preserveScroll: true,
            onSuccess: () => closeModal(),
        });
    };

    const statusTabs = [
        { key: "semua", label: "Semua Mentor" },
        { key: "pending", label: "Perlu Verifikasi" },
        { key: "approved", label: "Terverifikasi" },
        { key: "suspended", label: "Disuspend" },
    ];

    const renderVerificationBadge = (status) => {
        if (status === "approved") {
            return (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Terverifikasi
                </span>
            );
        }
        if (status === "pending") {
            return (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-inset ring-amber-200/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                    Menunggu
                </span>
            );
        }
        return (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 ring-1 ring-inset ring-rose-200/70">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                Ditolak
            </span>
        );
    };

    const renderAccountBadge = (isSuspended) => {
        if (isSuspended) {
            return (
                <span className="inline-flex items-center rounded-full bg-rose-100/80 px-2.5 py-1 text-xs font-bold text-rose-700">
                    Disuspend
                </span>
            );
        }
        return (
            <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                Aktif
            </span>
        );
    };

    const renderActionButtons = (mentor, isMobile = false) => (
        <div
            className={`flex flex-wrap items-center gap-1.5 ${
                isMobile ? "w-full pt-3 border-t border-slate-100" : "justify-end"
            }`}
        >
            <button
                type="button"
                onClick={() => openDiscordModal(mentor)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50/80 px-2.5 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-100 transition-colors cursor-pointer"
            >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
                Atur Link
            </button>

            {mentor.verification_status === "pending" && (
                <>
                    <button
                        type="button"
                        onClick={() => handleVerify(mentor.id, "approved")}
                        className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
                    >
                        ACC
                    </button>
                    <button
                        type="button"
                        onClick={() => handleVerify(mentor.id, "rejected")}
                        className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                        Tolak
                    </button>
                </>
            )}

            {mentor.is_suspended ? (
                <button
                    type="button"
                    onClick={() => openActionModal(mentor, "unsuspend")}
                    className="inline-flex items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer"
                >
                    Cabut Suspend
                </button>
            ) : (
                <button
                    type="button"
                    onClick={() => openActionModal(mentor, "suspend")}
                    className="inline-flex items-center justify-center rounded-lg border border-rose-200 bg-rose-50/80 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition-colors cursor-pointer"
                >
                    Suspend
                </button>
            )}
        </div>
    );

    return (
        <AdminLayout>
            <Head title="Kelola Mentor" />

            <div className="px-4 py-6 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl space-y-6">
                    {/* Header Halaman */}
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                                Kelola Mentor
                            </h1>
                            <p className="mt-1 text-sm text-slate-500">
                                Verifikasi pengajuan mentor, atur tautan room Discord, serta kelola status akun.
                            </p>
                        </div>
                        <div className="mt-2 sm:mt-0">
                            <span className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-2xs">
                                Total Ditampilkan: {mentors.length} Mentor
                            </span>
                        </div>
                    </div>

                    {/* Alert Flash Message */}
                    {flash?.success && (
                        <div className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                            <svg className="h-4 w-4 shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span>{flash.success}</span>
                        </div>
                    )}

                    {/* Toolbar Filter & Pencarian */}
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                        {/* Tab Filter */}
                        <div className="flex flex-wrap gap-1.5">
                            {statusTabs.map((tab) => {
                                const active = currentStatus === tab.key;
                                return (
                                    <button
                                        key={tab.key}
                                        type="button"
                                        onClick={() => handleFilter(tab.key)}
                                        className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                                            active
                                                ? "bg-[#6594B1] text-white shadow-sm shadow-[#6594B1]/25"
                                                : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Form Pencarian */}
                        <form onSubmit={handleSearch} className="flex w-full gap-2 lg:w-auto">
                            <div className="relative flex-1 sm:w-64 lg:w-72">
                                <svg
                                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <circle cx="11" cy="11" r="8" />
                                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                </svg>
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Cari nama, email, bidang..."
                                    className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-8 text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#6594B1] focus:outline-none focus:ring-2 focus:ring-[#6594B1]/20"
                                />
                                {search && (
                                    <button
                                        type="button"
                                        onClick={handleResetSearch}
                                        aria-label="Reset pencarian"
                                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                                    >
                                        ×
                                    </button>
                                )}
                            </div>
                            <button
                                type="submit"
                                className="shrink-0 rounded-xl bg-[#6594B1] px-4 py-2 text-sm font-medium text-white hover:bg-[#557F99] transition-colors cursor-pointer"
                            >
                                Cari
                            </button>
                        </form>
                    </div>

                    {/* TAMPILAN MOBILE & ZOOM TINGGI (< md): Card List */}
                    <div className="space-y-3 md:hidden">
                        {mentors.length === 0 ? (
                            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-10 text-center text-sm text-slate-400">
                                Data mentor tidak ditemukan.
                            </div>
                        ) : (
                            mentors.map((mentor) => (
                                <div
                                    key={mentor.id}
                                    className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs space-y-3"
                                >
                                    {/* Baris Atas: Nama & Badge Status */}
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#6594B1]/12 font-bold text-sm text-[#6594B1]">
                                                {mentor.name?.charAt(0)?.toUpperCase() || "M"}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="truncate font-semibold text-slate-900">
                                                    {mentor.name}
                                                </p>
                                                <p className="truncate text-xs text-slate-500">
                                                    {mentor.email}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end gap-1 shrink-0">
                                            {renderVerificationBadge(mentor.verification_status)}
                                            {renderAccountBadge(mentor.is_suspended)}
                                        </div>
                                    </div>

                                    {/* Detail Informasi */}
                                    <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-50/80 p-3 text-xs">
                                        <div>
                                            <span className="block text-slate-400">Keahlian</span>
                                            <span className="mt-0.5 block font-medium text-slate-700 break-words">
                                                {mentor.expertise || "-"}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="block text-slate-400">Tarif / Sesi</span>
                                            <span className="mt-0.5 block font-semibold text-slate-800">
                                                Rp {Number(mentor.price_per_session || 0).toLocaleString("id-ID")}
                                            </span>
                                        </div>
                                        <div className="col-span-2 pt-1 border-t border-slate-200/60">
                                            <span className="block text-slate-400">Link Discord</span>
                                            {mentor.discord_room_link ? (
                                                <a
                                                    href={mentor.discord_room_link}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="mt-0.5 block truncate font-medium text-[#6594B1] hover:underline"
                                                >
                                                    {mentor.discord_room_link}
                                                </a>
                                            ) : (
                                                <span className="mt-0.5 inline-block font-medium text-amber-600">
                                                    Belum diisi
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Aksi */}
                                    {renderActionButtons(mentor, true)}
                                </div>
                            ))
                        )}
                    </div>

                    {/* TAMPILAN TABLET & DESKTOP (>= md): Tabel dengan Horizontal Scroll Aman */}
                    <div className="hidden md:block overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xs">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm border-collapse">
                                <thead className="border-b border-slate-200 bg-slate-50/90 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                    <tr>
                                        <th className="px-5 py-3.5">Mentor</th>
                                        <th className="px-5 py-3.5">Keahlian</th>
                                        <th className="px-5 py-3.5 whitespace-nowrap">Tarif / Sesi</th>
                                        <th className="px-5 py-3.5 whitespace-nowrap">Verifikasi</th>
                                        <th className="px-5 py-3.5 whitespace-nowrap">Status Akun</th>
                                        <th className="px-5 py-3.5">Link Discord</th>
                                        <th className="px-5 py-3.5 text-right whitespace-nowrap">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {mentors.length === 0 ? (
                                        <tr>
                                            <td colSpan="7" className="px-6 py-12 text-center text-slate-400">
                                                Data mentor tidak ditemukan.
                                            </td>
                                        </tr>
                                    ) : (
                                        mentors.map((mentor) => (
                                            <tr
                                                key={mentor.id}
                                                className="hover:bg-slate-50/80 transition-colors"
                                            >
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center gap-3 min-w-[180px]">
                                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#6594B1]/12 text-xs font-bold text-[#6594B1]">
                                                            {mentor.name?.charAt(0)?.toUpperCase() || "M"}
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="font-semibold text-slate-800 truncate max-w-[200px]">
                                                                {mentor.name}
                                                            </p>
                                                            <p className="text-xs text-slate-400 truncate max-w-[200px]">
                                                                {mentor.email}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-5 py-4 text-slate-700 max-w-[200px]">
                                                    <span className="line-clamp-2">
                                                        {mentor.expertise || "-"}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-4 font-semibold text-slate-800 whitespace-nowrap tabular-nums">
                                                    Rp {Number(mentor.price_per_session || 0).toLocaleString("id-ID")}
                                                </td>
                                                <td className="px-5 py-4 whitespace-nowrap">
                                                    {renderVerificationBadge(mentor.verification_status)}
                                                </td>
                                                <td className="px-5 py-4 whitespace-nowrap">
                                                    {renderAccountBadge(mentor.is_suspended)}
                                                </td>
                                                <td className="px-5 py-4">
                                                    {mentor.discord_room_link ? (
                                                        <a
                                                            href={mentor.discord_room_link}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            title={mentor.discord_room_link}
                                                            className="block max-w-[170px] truncate text-xs font-medium text-[#6594B1] hover:underline"
                                                        >
                                                            {mentor.discord_room_link}
                                                        </a>
                                                    ) : (
                                                        <span className="inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 whitespace-nowrap">
                                                            Belum diisi
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-5 py-4 text-right whitespace-nowrap">
                                                    {renderActionButtons(mentor, false)}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal Suspend / Unsuspend */}
            {selectedMentor && modalAction !== "discord" && (
                <div
                    onClick={closeModal}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[1px] p-4"
                >
                    <form
                        onClick={(e) => e.stopPropagation()}
                        onSubmit={submitAction}
                        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-100"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <h3 className="text-lg font-bold text-slate-900">
                                {modalAction === "suspend"
                                    ? `Suspend Mentor: ${selectedMentor.name}`
                                    : `Cabut Suspend: ${selectedMentor.name}`}
                            </h3>
                            <button
                                type="button"
                                onClick={closeModal}
                                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
                            >
                                ×
                            </button>
                        </div>

                        {modalAction === "suspend" && (
                            <div className="mt-4">
                                <label className="block text-sm font-medium text-slate-700">
                                    Alasan Suspend <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={data.reason}
                                    onChange={(e) => setData("reason", e.target.value)}
                                    placeholder="Contoh: Pelanggaran SOP refund / tidak mengembalikan DP"
                                    className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#6594B1] focus:outline-none focus:ring-2 focus:ring-[#6594B1]/20"
                                />
                                {errors.reason && (
                                    <p className="mt-1 text-xs text-rose-600">{errors.reason}</p>
                                )}
                            </div>
                        )}

                        <div className="mt-4">
                            <label className="block text-sm font-medium text-slate-700">
                                Catatan Tambahan (Opsional)
                            </label>
                            <textarea
                                rows="3"
                                value={data.note}
                                onChange={(e) => setData("note", e.target.value)}
                                placeholder="Tambahkan catatan internal jika diperlukan..."
                                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#6594B1] focus:outline-none focus:ring-2 focus:ring-[#6594B1]/20"
                            />
                        </div>

                        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
                            <button
                                type="button"
                                onClick={closeModal}
                                className="w-full sm:w-auto rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                disabled={processing}
                                className={`w-full sm:w-auto rounded-xl px-4 py-2 text-sm font-semibold text-white transition-colors cursor-pointer disabled:opacity-60 ${
                                    modalAction === "suspend"
                                        ? "bg-rose-600 hover:bg-rose-700"
                                        : "bg-emerald-600 hover:bg-emerald-700"
                                }`}
                            >
                                {processing ? "Memproses..." : "Konfirmasi"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Modal Atur Link Room Discord */}
            {selectedMentor && modalAction === "discord" && (
                <div
                    onClick={closeModal}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[1px] p-4"
                >
                    <form
                        onClick={(e) => e.stopPropagation()}
                        onSubmit={submitDiscord}
                        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-100"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <h3 className="text-lg font-bold text-slate-900">
                                Link Room Discord: {selectedMentor.name}
                            </h3>
                            <button
                                type="button"
                                onClick={closeModal}
                                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
                            >
                                ×
                            </button>
                        </div>

                        <p className="mt-2 text-sm text-slate-500">
                            Mentor belum dapat menerima pengajuan booking selama link ini masih kosong.
                        </p>

                        <div className="mt-4">
                            <label className="block text-sm font-medium text-slate-700">
                                Link Room Discord <span className="text-rose-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={discordForm.discord_room_link}
                                onChange={(e) =>
                                    setDiscordField("discord_room_link", e.target.value)
                                }
                                placeholder="https://discord.gg/nama-room"
                                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-[#6594B1] focus:outline-none focus:ring-2 focus:ring-[#6594B1]/20"
                            />
                            {discordErrors.discord_room_link && (
                                <p className="mt-1 text-xs text-rose-600">
                                    {discordErrors.discord_room_link}
                                </p>
                            )}
                        </div>

                        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
                            <button
                                type="button"
                                onClick={closeModal}
                                className="w-full sm:w-auto rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
                            >
                                Batal
                            </button>
                            <button
                                type="submit"
                                disabled={discordProcessing}
                                className="w-full sm:w-auto rounded-xl bg-[#6594B1] px-4 py-2 text-sm font-semibold text-white hover:bg-[#557F99] transition-colors cursor-pointer disabled:opacity-60"
                            >
                                {discordProcessing ? "Menyimpan..." : "Simpan Link"}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </AdminLayout>
    );
}