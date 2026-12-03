import { Head, useForm } from "@inertiajs/react";
import { useState } from "react";

export default function UnresolvedInquiryResponse({ recipient }) {
    const inquiry = recipient.inquiry;
    const caseData = inquiry.unresolved_session_case;
    const session = caseData.mentoring_session;

    const hasResponded = recipient.response_status === "responded";
    const submittedEvidence = recipient.evidence_paths ?? [];

    const form = useForm({
        response: recipient.response ?? "",
        evidence: [],
    });

    const [fileError, setFileError] = useState("");

    const deadline = inquiry.deadline_at ?? inquiry.deadline;

    const formattedDeadline = deadline
        ? new Date(
              deadline.replace(" ", "T") +
                  (deadline.includes("Z") ? "" : "+07:00"),
          ).toLocaleString("id-ID", {
              day: "2-digit",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
          })
        : "-";

    const formattedSchedule = session?.schedule_time
        ? new Date(
              session.schedule_time.replace(" ", "T") +
                  (session.schedule_time.includes("Z") ? "" : "+07:00"),
          ).toLocaleString("id-ID", {
              day: "2-digit",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
          })
        : "-";

    const handleFiles = (e) => {
        const selectedFiles = Array.from(e.target.files || []);

        if (selectedFiles.length > 5) {
            setFileError("Maksimal 5 file bukti.");
            form.setData("evidence", []);
            e.target.value = "";
            return;
        }

        const invalidFiles = selectedFiles.filter(
            (file) =>
                file.size > 5 * 1024 * 1024 ||
                !["image/jpeg", "image/png", "application/pdf"].includes(
                    file.type,
                ),
        );

        if (invalidFiles.length > 0) {
            setFileError(
                "File harus berupa JPG, PNG, atau PDF dengan ukuran maksimal 5 MB per file.",
            );
            form.setData("evidence", []);
            e.target.value = "";
            return;
        }

        setFileError("");
        form.setData("evidence", selectedFiles);
    };

    const submit = (e) => {
        e.preventDefault();

        form.post(route("unresolved-case-inquiries.respond", recipient.id), {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title="Berikan Klarifikasi" />

            <div className="min-h-screen bg-white px-5 py-8 sm:px-10 lg:px-16">
                <main className="mx-auto w-full max-w-6xl">
                    {/* Kembali ke dashboard */}
                    <a
                        href={route("mentor.dashboard")}
                        className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#5D91AE]"
                    >
                        <span>←</span>
                        Kembali ke Dashboard
                    </a>

                    {/* Judul halaman */}
                    <div className="mb-6">
                        <div className="mb-3 inline-flex items-center rounded-full bg-[#EAF3F8] px-3 py-1.5 text-xs font-semibold text-[#527F99]">
                            PERMINTAAN KLARIFIKASI
                        </div>

                        <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
                            Klarifikasi Sesi Mentoring
                        </h1>

                        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                            Admin meminta klarifikasi terkait sesi mentoring
                            yang belum terselesaikan. Silakan berikan penjelasan
                            berdasarkan kondisi yang sebenarnya.
                        </p>
                    </div>

                    {/* Kartu utama */}
                    <div className="overflow-hidden rounded-2xl border border-[#DCEAF1] bg-white shadow-sm">
                        {/* Header kartu */}
                        <div className="border-b border-[#DCEAF1] bg-[#EDF5F9] px-6 py-6 sm:px-9">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-lg font-bold text-slate-800">
                                        Formulir Klarifikasi
                                    </h2>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Permintaan klarifikasi dari
                                        administrator
                                    </p>
                                </div>

                                <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#527F99] ring-1 ring-[#DCEAF1]">
                                    Tahap {inquiry?.stage ?? "-"}
                                </span>
                            </div>
                        </div>

                        <div className="space-y-9 px-6 py-8 sm:px-10 sm:py-10 lg:px-12">
                            {/* Status respons */}
                            {hasResponded && (
                                <div className="rounded-xl border border-[#CDE8D8] bg-[#F0F9F3] p-5">
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D9F0E1] text-[#27834B]">
                                            <span className="text-xl">✓</span>
                                        </div>

                                        <div>
                                            <h3 className="font-bold text-[#27834B]">
                                                Klarifikasi Berhasil Dikirim
                                            </h3>
                                            <p className="mt-1 text-sm leading-6 text-slate-600">
                                                Jawaban klarifikasi kamu telah
                                                diterima dan tersimpan.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                            {/* Informasi sesi */}
                            <section>
                                <div className="mb-4">
                                    <h3 className="text-base font-bold text-slate-800">
                                        Informasi Sesi Mentoring
                                    </h3>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Detail sesi mentoring yang perlu
                                        diklarifikasi.
                                    </p>
                                </div>

                                <div className="grid gap-4 rounded-xl border border-[#D5E0E8] bg-[#F5F9FB] p-5 sm:grid-cols-2">
                                    <div>
                                        <p className="text-xs font-medium text-slate-500">
                                            ID Sesi
                                        </p>
                                        <p className="mt-1.5 text-sm font-semibold text-slate-800">
                                            #{session?.id ?? "-"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium text-slate-500">
                                            Status Sesi
                                        </p>
                                        <p className="mt-1.5 text-sm font-semibold text-slate-800">
                                            {session?.status ?? "-"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium text-slate-500">
                                            Nama Mentee
                                        </p>
                                        <p className="mt-1.5 text-sm font-semibold text-slate-800">
                                            {session?.student?.name ?? "-"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium text-slate-500">
                                            Nama Mentor
                                        </p>
                                        <p className="mt-1.5 text-sm font-semibold text-slate-800">
                                            {session?.mentor?.name ?? "-"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium text-slate-500">
                                            Jadwal Mentoring
                                        </p>
                                        <p className="mt-1.5 text-sm font-semibold text-slate-800">
                                            {formattedSchedule}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium text-slate-500">
                                            Status Kasus
                                        </p>
                                        <p className="mt-1.5 text-sm font-semibold text-amber-700">
                                            {caseData?.status ?? "-"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium text-slate-500">
                                            Tahap Klarifikasi
                                        </p>
                                        <p className="mt-1.5 text-sm font-semibold text-slate-800">
                                            Tahap {inquiry?.stage ?? "-"}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium text-slate-500">
                                            Batas Respons
                                        </p>
                                        <p className="mt-1.5 text-sm font-semibold text-slate-800">
                                            {formattedDeadline}
                                        </p>
                                    </div>
                                </div>
                            </section>

                            {/* Pesan admin */}
                            <section>
                                <div className="mb-4">
                                    <h3 className="text-base font-bold text-slate-800">
                                        Permintaan Klarifikasi Admin
                                    </h3>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Perhatikan pesan berikut sebelum
                                        memberikan jawaban.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-[#DCEAF1] bg-[#F0F7FA] p-5 sm:p-6">
                                    <p className="mb-3 text-sm font-semibold text-[#527F99]">
                                        Catatan dari Admin
                                    </p>

                                    <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
                                        {inquiry?.admin_note ?? "-"}
                                    </p>
                                </div>
                            </section>

                            {/* Status respons */}
                            {hasResponded && (
                                <section className="space-y-6">
                                    {/* Jawaban yang telah dikirim */}
                                    <div>
                                        <h3 className="mb-3 font-bold text-slate-800">
                                            Jawaban Klarifikasi
                                        </h3>

                                        <div className="rounded-xl border border-[#DCEAF1] bg-[#F5F9FB] p-5">
                                            <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
                                                {recipient.response}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Bukti yang telah dikirim */}
                                    <div>
                                        <h3 className="mb-3 font-bold text-slate-800">
                                            Bukti Pendukung
                                        </h3>

                                        {submittedEvidence.length > 0 ? (
                                            <div className="space-y-3">
                                                {submittedEvidence.map(
                                                    (evidence, index) => (
                                                        <div
                                                            key={
                                                                evidence.public_id ??
                                                                index
                                                            }
                                                            className="flex items-center gap-3 rounded-xl border border-[#DCEAF1] bg-white p-4"
                                                        >
                                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF3F8] text-sm font-bold text-[#527F99]">
                                                                {evidence.resource_type ===
                                                                "image"
                                                                    ? "IMG"
                                                                    : "PDF"}
                                                            </div>

                                                            <div className="min-w-0 flex-1">
                                                                <p className="truncate text-sm font-semibold text-slate-700">
                                                                    {evidence.original_name ??
                                                                        "File bukti"}
                                                                </p>
                                                                <p className="text-xs text-slate-500">
                                                                    Bukti telah
                                                                    tersimpan
                                                                </p>
                                                            </div>

                                                            {evidence.url && (
                                                                <a
                                                                    href={
                                                                        evidence.url
                                                                    }
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="shrink-0 rounded-lg bg-[#EAF3F8] px-3 py-2 text-xs font-semibold text-[#527F99] transition hover:bg-[#DCEAF1]"
                                                                >
                                                                    Buka Bukti
                                                                </a>
                                                            )}
                                                        </div>
                                                    ),
                                                )}
                                            </div>
                                        ) : (
                                            <div className="rounded-xl border border-[#DCEAF1] bg-[#F5F9FB] p-4 text-sm text-slate-500">
                                                Tidak ada bukti pendukung yang
                                                diunggah.
                                            </div>
                                        )}
                                    </div>

                                    <div className="border-t border-slate-200 pt-5">
                                        <a
                                            href={route("mentor.dashboard")}
                                            className="inline-flex rounded-xl bg-[#6B9FBA] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#568BA8]"
                                        >
                                            Kembali ke Dashboard
                                        </a>
                                    </div>
                                </section>
                            )}
                            {/* Form respons hanya untuk mentor yang belum merespons */}
                            {!hasResponded && (
                                <form onSubmit={submit} className="space-y-8">
                                    <section>
                                        <div className="mb-4">
                                            <h3 className="text-base font-bold text-slate-800">
                                                Jawaban Klarifikasi
                                            </h3>
                                            <p className="mt-1 text-sm text-slate-500">
                                                Jelaskan kronologi dan kondisi
                                                sesi mentoring secara jujur dan
                                                lengkap.
                                            </p>
                                        </div>

                                        <label
                                            htmlFor="response"
                                            className="mb-2 block text-sm font-semibold text-slate-700"
                                        >
                                            Kronologi atau penjelasan sesi
                                            <span className="ml-1 text-red-500">
                                                *
                                            </span>
                                        </label>

                                        <textarea
                                            id="response"
                                            value={form.data.response}
                                            onChange={(e) =>
                                                form.setData(
                                                    "response",
                                                    e.target.value,
                                                )
                                            }
                                            rows={8}
                                            maxLength={5000}
                                            required
                                            placeholder="Tuliskan kronologi sesi mentoring, apakah sesi terlaksana, bagaimana pelaksanaannya, dan kendala yang mungkin terjadi..."
                                            className="w-full rounded-xl border border-slate-300 bg-white px-5 py-4 text-sm leading-7 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#8CB7CE] focus:ring-4 focus:ring-[#EAF3F8]"
                                        />

                                        <div className="mt-2 flex justify-between text-xs text-slate-500">
                                            <span>Maksimal 5.000 karakter</span>
                                            <span
                                                className={
                                                    form.data.response.length >=
                                                    4500
                                                        ? "font-semibold text-amber-600"
                                                        : ""
                                                }
                                            >
                                                {form.data.response.length}/5000
                                            </span>
                                        </div>

                                        {form.errors.response && (
                                            <p className="mt-2 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                                {form.errors.response}
                                            </p>
                                        )}
                                    </section>

                                    {/* Bukti pendukung */}
                                    <section>
                                        <div className="mb-4">
                                            <h3 className="text-base font-bold text-slate-800">
                                                Bukti Pendukung
                                            </h3>
                                            <p className="mt-1 text-sm text-slate-500">
                                                Unggah bukti jika tersedia.
                                                Bagian ini bersifat opsional.
                                            </p>
                                        </div>

                                        <label
                                            htmlFor="evidence"
                                            className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-[#BDD5E2] bg-[#F5F9FB] px-5 py-10 text-center transition hover:border-[#8CB7CE] hover:bg-[#EDF5F9]"
                                        >
                                            <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#E1EEF5] text-2xl font-semibold text-[#527F99]">
                                                ↑
                                            </span>

                                            <span className="text-sm font-semibold text-slate-700">
                                                Pilih file bukti
                                            </span>

                                            <span className="mt-2 text-xs text-slate-500">
                                                JPG, PNG, atau PDF · Maksimal 5
                                                file · 5 MB per file
                                            </span>

                                            <input
                                                id="evidence"
                                                type="file"
                                                multiple
                                                accept=".jpg,.jpeg,.png,.pdf"
                                                onChange={handleFiles}
                                                className="sr-only"
                                            />
                                        </label>

                                        {form.data.evidence.length > 0 && (
                                            <div className="mt-3 space-y-2">
                                                {form.data.evidence.map(
                                                    (file, index) => (
                                                        <div
                                                            key={`${file.name}-${index}`}
                                                            className="flex items-center gap-3 rounded-lg border border-[#DCEAF1] bg-white p-3"
                                                        >
                                                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF3F8] text-xs font-bold text-[#527F99]">
                                                                {file.type ===
                                                                "application/pdf"
                                                                    ? "PDF"
                                                                    : "IMG"}
                                                            </span>

                                                            <div className="min-w-0 flex-1">
                                                                <p className="truncate text-sm font-medium text-slate-700">
                                                                    {file.name}
                                                                </p>
                                                                <p className="text-xs text-slate-500">
                                                                    {(
                                                                        file.size /
                                                                        (1024 *
                                                                            1024)
                                                                    ).toFixed(
                                                                        2,
                                                                    )}{" "}
                                                                    MB
                                                                </p>
                                                            </div>
                                                        </div>
                                                    ),
                                                )}
                                            </div>
                                        )}

                                        {fileError && (
                                            <p className="mt-2 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                                {fileError}
                                            </p>
                                        )}

                                        {form.errors.evidence && (
                                            <p className="mt-2 text-sm text-red-600">
                                                {form.errors.evidence}
                                            </p>
                                        )}
                                    </section>

                                    {/* Informasi tambahan */}
                                    <div className="flex gap-3 rounded-xl border border-[#DCEAF1] bg-[#F0F7FA] p-5">
                                        <span className="text-lg text-[#527F99]">
                                            ℹ
                                        </span>

                                        <p className="text-sm leading-6 text-slate-700">
                                            Pastikan jawaban dan bukti yang
                                            diberikan sesuai dengan kondisi
                                            sebenarnya. Klarifikasi ini akan
                                            digunakan oleh admin sebagai bahan
                                            peninjauan kasus.
                                        </p>
                                    </div>

                                    {/* Tombol aksi */}
                                    <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:justify-end">
                                        <a
                                            href={route("mentor.dashboard")}
                                            className="rounded-xl border border-slate-300 px-6 py-3 text-center text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                                        >
                                            Batal
                                        </a>

                                        <button
                                            type="submit"
                                            disabled={
                                                form.processing ||
                                                !form.data.response.trim() ||
                                                !!fileError
                                            }
                                            className="rounded-xl bg-[#6B9FBA] px-7 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#568BA8] disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {form.processing
                                                ? "Mengirim Klarifikasi..."
                                                : "Kirim Klarifikasi"}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>

                    <p className="mt-6 text-center text-xs text-slate-400">
                        Pathway Mentoring Platform
                    </p>
                </main>
            </div>
        </>
    );
}
