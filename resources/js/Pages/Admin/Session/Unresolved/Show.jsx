import React, { useState } from "react";
import { Head, Link, useForm } from "@inertiajs/react";
import AdminLayout from "@/Layouts/AdminLayout";
import Badge from "@/Components/ui/Badge";

export default function UnresolvedSessionShow({ case: caseData }) {
    const [showRequestMenu, setShowRequestMenu] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        recipient: "",
        admin_note: "",
    });

    const {
        data: decisionData,
        setData: setDecisionData,
        patch: submitDecision,
        processing: decisionProcessing,
        errors: decisionErrors,
    } = useForm({
        decision: caseData.decision ?? "",
        admin_note: caseData.admin_note ?? "",
    });

    const inquiryCount = caseData.inquiries?.length ?? 0;
    const canSendInquiry = inquiryCount < 2;
    const nextInquiryStage = inquiryCount + 1;

    const submitInquiry = () => {
        post(route("admin.unresolved-sessions.inquiries.store", caseData.id), {
            onSuccess: () => {
                setSelectedRequest(null);
                setShowRequestMenu(false);
                reset();
            },
        });
    };

    const handleSubmitDecision = () => {
        submitDecision(
            route("admin.unresolved-sessions.decision", caseData.id),
            {
                preserveScroll: true,
            },
        );
    };

    const session = caseData?.mentoring_session ?? {};
    const mentor = session?.mentor ?? {};
    const student = session?.student ?? {};
    const rescheduleRequests = session?.reschedule_requests ?? [];

    const formatDate = (date) => {
        if (!date) return { date: "-", time: "-" };

        const parsedDate = new Date(date);

        return {
            date: new Intl.DateTimeFormat("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "Asia/Jakarta",
            }).format(parsedDate),

            time: new Intl.DateTimeFormat("id-ID", {
                hour: "2-digit",
                minute: "2-digit",
                hourCycle: "h23",
                timeZone: "Asia/Jakarta",
            }).format(parsedDate),
        };
    };

    const scheduleTime = formatDate(session.schedule_time);
    const endTime = formatDate(session.end_time);

    const requestOptions = [
        { value: "mentee", label: "Minta Keterangan Mentee" },
        { value: "mentor", label: "Minta Keterangan Mentor" },
        { value: "both", label: "Minta Keterangan Kedua Pihak" },
    ];

    const formatRescheduleStatus = (status) => {
        const statusLabels = {
            menunggu_respons: "Menunggu Respons",
            pending: "Menunggu Respons",
            disetujui: "Disetujui",
            approved: "Disetujui",
            ditolak: "Ditolak",
            rejected: "Ditolak",
            dibatalkan: "Dibatalkan",
            cancelled: "Dibatalkan",
            canceled: "Dibatalkan",
        };

        return statusLabels[status?.toLowerCase()] ?? status ?? "-";
    };

    const formatRequestType = (type) => {
        const typeLabels = {
            mentor: "Mentor",
            mentee: "Mentee",
            student: "Mentee",
            student_reschedule: "Mentee",
            mentor_reschedule: "Mentor",
        };

        return typeLabels[type?.toLowerCase()] ?? type ?? "-";
    };

    const getRequesterName = (request) => {
        if (request.requested_by === "student") {
            return student.name ?? "-";
        }

        if (request.requested_by === "mentor") {
            return mentor.name ?? "-";
        }

        return "-";
    };
    return (
        <AdminLayout>
            <Head title={`Detail Sesi #${session.id ?? "-"}`} />

            <div className="min-h-screen bg-slate-50 p-8">
                <div className="mx-auto max-w-7xl">
                    {/* Header */}
                    <div className="mb-5">
                        <Link
                            href="/admin/sessions?status=perlu_ditinjau"
                            className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-blue-600"
                        >
                            ← Kembali ke Sesi Perlu Ditinjau
                        </Link>

                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <h1 className="text-xl font-bold tracking-tight text-slate-800 md:text-2xl">
                                    Detail Sesi Perlu Ditinjau
                                </h1>

                                <p className="mt-1 text-sm text-slate-500">
                                    Tinjau informasi sesi mentoring dan tentukan
                                    tindak lanjut yang diperlukan.
                                </p>
                            </div>

                            <Badge variant="warning" size="md">
                                Perlu Ditinjau
                            </Badge>
                        </div>
                    </div>

                    {/* Ringkasan Sesi */}
                    <div className="mb-5 rounded-xl border border-slate-300 bg-white p-4 shadow-sm md:p-5">
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                            <h2 className="flex items-center gap-2 text-base font-semibold text-slate-800">
                                <span className="h-5 w-1 rounded-full bg-blue-500"></span>
                                Ringkasan Sesi
                            </h2>

                            <span className="text-sm font-medium text-slate-500">
                                ID Sesi: #{session.id ?? "-"}
                            </span>
                        </div>

                        {/* Mentor dan Mentee */}
                        <div className="mb-3 grid grid-cols-1 gap-2 md:grid-cols-2">
                            {/* Mentor */}
                            <div className="rounded-lg border border-blue-100 bg-blue-50 p-3">
                                <p className="mb-1 text-xs text-slate-500">
                                    Mentor
                                </p>
                                <p className="font-semibold text-slate-800">
                                    {mentor.name ?? "-"}
                                </p>
                                <p className="mt-1 text-sm text-slate-500">
                                    {mentor.email ?? "-"}
                                </p>
                            </div>

                            {/* Mentee */}
                            <div className="rounded-lg border border-blue-100 bg-blue-50 p-3">
                                <p className="mb-1 text-xs text-slate-500">
                                    Mentee
                                </p>
                                <p className="font-semibold text-slate-800">
                                    {student.name ?? "-"}
                                </p>
                                <p className="mt-1 text-sm text-slate-500">
                                    {student.email ?? "-"}
                                </p>
                            </div>
                        </div>

                        {/* Jadwal dan Detail Sesi */}
                        <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 p-3 sm:grid-cols-2">
                            {/* Waktu Mulai */}
                            <div>
                                <p className="text-xs text-slate-500">Mulai</p>
                                <p className="mt-1 font-semibold text-slate-800">
                                    {scheduleTime.date}
                                </p>
                                <p className="text-sm text-slate-500">
                                    {scheduleTime.time} WIB
                                </p>
                            </div>

                            {/* Waktu Berakhir */}
                            <div>
                                <p className="text-xs text-slate-500">
                                    Berakhir
                                </p>
                                <p className="mt-1 font-semibold text-slate-800">
                                    {endTime.date}
                                </p>
                                <p className="text-sm text-slate-500">
                                    {endTime.time} WIB
                                </p>
                            </div>

                            {/* Durasi */}
                            <div>
                                <p className="text-xs text-slate-500">Durasi</p>
                                <p className="mt-1 font-semibold text-slate-800">
                                    {session.duration_hours ?? "-"} jam
                                </p>
                            </div>

                            {/* Jenis Sesi */}
                            <div>
                                <p className="text-xs text-slate-500">Jenis</p>
                                <p className="mt-1 font-semibold text-slate-800">
                                    {session.is_free_session
                                        ? "Sesi Gratis"
                                        : "Sesi Berbayar"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Alasan Peninjauan */}
                    <div className="mb-5 rounded-xl border border-amber-200/80 bg-white p-4 shadow-sm md:p-5">
                        <div className="mb-3 flex items-center gap-2">
                            <span className="h-5 w-1 rounded-full bg-amber-500"></span>
                            <h2 className="text-base font-semibold text-slate-800">
                                Alasan Peninjauan
                            </h2>
                        </div>

                        <div className="rounded-lg border border-amber-100 bg-amber-50/70 p-3">
                            <p className="text-sm leading-relaxed text-amber-900">
                                Sesi mentoring telah melewati waktu berakhir
                                lebih dari 24 jam, tetapi belum tercatat
                                penyelesaian sesi maupun laporan ketidakhadiran.
                                Sesi ini dimasukkan ke daftar peninjauan admin
                                untuk memastikan kondisi sebenarnya.
                            </p>
                        </div>

                        <p className="mt-3 text-xs leading-relaxed text-slate-500">
                            Deteksi ini bukan penetapan kesalahan oleh mentor
                            maupun mentee. Admin perlu meninjau informasi dan
                            keterangan dari pihak terkait sebelum menentukan
                            tindak lanjut.
                        </p>
                    </div>

                    {/* Riwayat Perubahan Jadwal */}
                    <div className="mb-5 rounded-xl border border-slate-300 bg-white p-4 shadow-sm md:p-5">
                        <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-slate-800">
                            <span className="h-5 w-1 rounded-full bg-slate-400"></span>
                            Riwayat Perubahan Jadwal
                        </h2>

                        {rescheduleRequests.length === 0 ? (
                            <p className="text-sm text-slate-500">
                                Belum terdapat riwayat permintaan perubahan
                                jadwal.
                            </p>
                        ) : (
                            <div className="divide-y divide-slate-100">
                                {rescheduleRequests.map((request, index) => (
                                    <div
                                        key={request.id ?? index}
                                        className="py-4 first:pt-0 last:pb-0"
                                    >
                                        {/* Header Permintaan */}
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <h3 className="font-semibold text-slate-800">
                                                Permintaan #{index + 1}
                                            </h3>

                                            <Badge variant="neutral" size="md">
                                                {formatRescheduleStatus(
                                                    request.status,
                                                )}
                                            </Badge>
                                        </div>

                                        {/* Pemohon */}
                                        <div className="mt-2">
                                            <p className="text-sm text-slate-700">
                                                <span className="text-slate-500">
                                                    Diajukan oleh{" "}
                                                </span>
                                                <span className="font-medium">
                                                    {getRequesterName(request)}
                                                </span>
                                            </p>

                                            {request.request_type && (
                                                <p className="text-xs text-slate-500">
                                                    {formatRequestType(
                                                        request.request_type,
                                                    )}
                                                </p>
                                            )}
                                        </div>

                                        {/* Perbandingan Jadwal */}
                                        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                            <div className="rounded-lg border border-slate-200 bg-slate-200 p-3">
                                                {" "}
                                                <p className="text-xs font-medium text-slate-500">
                                                    Jadwal Lama
                                                </p>
                                                <p className="mt-1 font-medium text-slate-800">
                                                    {
                                                        formatDate(
                                                            request.old_schedule_time,
                                                        ).date
                                                    }
                                                </p>
                                                <p className="text-sm text-slate-500">
                                                    {
                                                        formatDate(
                                                            request.old_schedule_time,
                                                        ).time
                                                    }{" "}
                                                    WIB
                                                </p>
                                            </div>

                                            <div className="rounded-lg bg-blue-50 p-3">
                                                <p className="text-xs font-medium text-slate-500">
                                                    Jadwal yang Diajukan
                                                </p>

                                                <p className="mt-1 font-medium text-slate-800">
                                                    {
                                                        formatDate(
                                                            request.new_schedule_time,
                                                        ).date
                                                    }
                                                </p>

                                                <p className="text-sm text-slate-500">
                                                    {
                                                        formatDate(
                                                            request.new_schedule_time,
                                                        ).time
                                                    }{" "}
                                                    WIB
                                                </p>
                                            </div>
                                        </div>

                                        {/* Alasan Perubahan */}
                                        {request.reason && (
                                            <div className="mt-3">
                                                <p className="text-xs font-medium text-slate-500">
                                                    Alasan Perubahan
                                                </p>

                                                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                                                    {request.reason}
                                                </p>
                                            </div>
                                        )}

                                        {/* Waktu Respons */}
                                        {request.responded_at && (
                                            <div className="mt-3 text-xs text-slate-500">
                                                <span className="font-medium">
                                                    Direspons pada:{" "}
                                                </span>
                                                {
                                                    formatDate(
                                                        request.responded_at,
                                                    ).date
                                                }
                                                {" · "}
                                                {
                                                    formatDate(
                                                        request.responded_at,
                                                    ).time
                                                }{" "}
                                                WIB
                                            </div>
                                        )}

                                        {/* Alasan Penolakan */}
                                        {request.rejection_reason && (
                                            <div className="mt-3 rounded-lg border border-rose-100 bg-rose-50/70 p-3">
                                                <p className="text-xs font-medium text-rose-800">
                                                    Alasan Penolakan
                                                </p>

                                                <p className="mt-1 text-sm leading-relaxed text-rose-700">
                                                    {request.rejection_reason}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Minta Keterangan */}
                    <div className="mb-5 rounded-xl border border-slate-300 bg-white p-4 shadow-sm md:p-5">
                        <h2 className="flex items-center gap-2 text-base font-semibold text-slate-800">
                            <span className="h-5 w-1 rounded-full bg-blue-500"></span>
                            Minta Klarifikasi
                        </h2>

                        <p className="mt-2 text-sm leading-relaxed text-slate-500">
                            Admin dapat meminta Klarifikasi dari mentee, mentor,
                            atau kedua pihak untuk memperoleh informasi mengenai
                            pelaksanaan sesi sebelum menentukan tindak lanjut.
                        </p>

                        <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3">
                            <p className="text-sm font-medium text-amber-800">
                                Ketentuan Permintaan Klarifikasi
                            </p>

                            <ul className="mt-2 space-y-1 text-xs leading-relaxed text-amber-700">
                                <li>
                                    • Maksimal 2 tahap permintaan klarifikasi
                                    untuk setiap kasus.
                                </li>
                                <li>
                                    • Penerima setiap tahap dapat dipilih:
                                    mentor, mentee, atau keduanya.
                                </li>
                                <li>
                                    • Permintaan kedua digunakan apabila
                                    keterangan atau bukti yang diperoleh masih
                                    belum cukup.
                                </li>
                                <li>
                                    • Tidak merespons tidak secara otomatis
                                    berarti pihak tersebut bersalah.
                                </li>
                            </ul>
                        </div>

                        <div className="mt-4">
                            {canSendInquiry ? (
                                <div className="relative inline-block">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowRequestMenu(!showRequestMenu)
                                        }
                                        className="inline-flex items-center gap-2 rounded-lg bg-[#6594B1] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#527E99]"
                                    >
                                        Minta Klarifikasi Tahap{" "}
                                        {nextInquiryStage}
                                        <span
                                            className={`transition-transform duration-200 ${
                                                showRequestMenu
                                                    ? "rotate-180"
                                                    : ""
                                            }`}
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="m6 9 6 6 6-6" />
                                            </svg>
                                        </span>
                                    </button>

                                    {showRequestMenu && (
                                        <div className="absolute left-0 z-10 mt-2 w-72 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
                                            {requestOptions.map((option) => (
                                                <button
                                                    key={option.value}
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedRequest(
                                                            option.value,
                                                        );
                                                        setData(
                                                            "recipient",
                                                            option.value,
                                                        );
                                                        setShowRequestMenu(
                                                            false,
                                                        );
                                                    }}
                                                    className="block w-full px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
                                                >
                                                    {option.label}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
                                    <p className="text-sm font-medium text-slate-700">
                                        Batas permintaan klarifikasi telah
                                        tercapai.
                                    </p>
                                    <p className="mt-1 text-sm text-slate-500">
                                        Kasus ini telah memiliki 2 tahap
                                        permintaan klarifikasi. Admin dapat
                                        melanjutkan peninjauan dan menetapkan
                                        keputusan berdasarkan informasi serta
                                        bukti yang tersedia.
                                    </p>
                                </div>
                            )}

                            {selectedRequest && (
                                <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
                                    <p className="text-sm font-medium text-blue-900">
                                        {
                                            requestOptions.find(
                                                (option) =>
                                                    option.value ===
                                                    selectedRequest,
                                            )?.label
                                        }
                                    </p>

                                    <div className="mt-3">
                                        <label
                                            htmlFor="admin_note"
                                            className="mb-2 block text-sm font-medium text-slate-700"
                                        >
                                            Tuliskan pertanyaan atau klarifikasi
                                            yang perlu dijelaskan oleh pihak
                                            terkait
                                        </label>

                                        <textarea
                                            id="admin_note"
                                            value={data.admin_note}
                                            onChange={(e) =>
                                                setData(
                                                    "admin_note",
                                                    e.target.value,
                                                )
                                            }
                                            rows={4}
                                            maxLength={5000}
                                            placeholder="Contoh: Mohon konfirmasi apakah sesi mentoring pada jadwal yang telah ditentukan benar-benar dilaksanakan. Jika sesi berlangsung, mohon jelaskan secara singkat pelaksanaannya. Apabila terdapat kendala, silakan jelaskan kendala yang dialami."
                                            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        />

                                        {errors.admin_note && (
                                            <p className="mt-1 text-sm text-red-600">
                                                {errors.admin_note}
                                            </p>
                                        )}

                                        <p className="mt-1 text-xs text-slate-500">
                                            Placeholder hanya sebagai panduan,
                                            pesan dapat disesuaikan kembali.
                                            Maksimal 5.000 karakter.
                                        </p>
                                    </div>

                                    <div className="mt-4 flex flex-wrap gap-2">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSelectedRequest(null);
                                                setData({
                                                    recipient: "",
                                                    admin_note: "",
                                                });
                                                reset();
                                            }}
                                            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                                        >
                                            Batal
                                        </button>

                                        <button
                                            type="button"
                                            onClick={submitInquiry}
                                            disabled={
                                                processing ||
                                                !data.admin_note.trim()
                                            }
                                            className="rounded-lg bg-[#6594B1] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#527E99] disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            Kirim
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    {/* Riwayat Permintaan Keterangan */}
                    <div className="mb-5 rounded-xl border border-slate-300 bg-white p-4 shadow-sm md:p-5">
                        <h2 className="flex items-center gap-2 text-base font-semibold text-slate-800">
                            <span className="h-5 w-1 rounded-full bg-slate-400"></span>
                            Riwayat Permintaan Keterangan
                        </h2>

                        <p className="mt-2 text-sm leading-relaxed text-slate-500">
                            Riwayat permintaan klarifikasi yang telah dikirim
                            kepada mentor atau mentee dalam proses peninjauan.
                        </p>

                        {caseData.inquiries?.length > 0 ? (
                            <div className="mt-4 space-y-4">
                                {caseData.inquiries.map((inquiry) => (
                                    <div
                                        key={inquiry.id}
                                        className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <h3 className="font-semibold text-slate-800">
                                                Permintaan Klarifikasi Tahap{" "}
                                                {inquiry.stage}
                                            </h3>

                                            <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                                                Dalam Proses
                                            </span>
                                        </div>

                                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                                            <div className="rounded-lg border border-slate-200 bg-white p-3">
                                                <p className="text-xs text-slate-500">
                                                    Dikirim
                                                </p>
                                                <p className="mt-1 text-sm font-medium text-slate-800">
                                                    {inquiry.sent_at
                                                        ? new Intl.DateTimeFormat(
                                                              "id-ID",
                                                              {
                                                                  dateStyle:
                                                                      "long",
                                                                  timeStyle:
                                                                      "short",
                                                                  timeZone:
                                                                      "Asia/Jakarta",
                                                              },
                                                          ).format(
                                                              new Date(
                                                                  inquiry.sent_at,
                                                              ),
                                                          ) + " WIB"
                                                        : "-"}
                                                </p>
                                            </div>

                                            <div className="rounded-lg border border-slate-200 bg-white p-3">
                                                <p className="text-xs text-slate-500">
                                                    Batas Respons
                                                </p>
                                                <p className="mt-1 text-sm font-medium text-slate-800">
                                                    {inquiry.deadline_at
                                                        ? new Intl.DateTimeFormat(
                                                              "id-ID",
                                                              {
                                                                  dateStyle:
                                                                      "long",
                                                                  timeStyle:
                                                                      "short",
                                                                  timeZone:
                                                                      "Asia/Jakarta",
                                                              },
                                                          ).format(
                                                              new Date(
                                                                  inquiry.deadline_at,
                                                              ),
                                                          ) + " WIB"
                                                        : "-"}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-4">
                                            <p className="text-xs font-medium text-slate-500">
                                                Pesan Admin
                                            </p>

                                            <div className="mt-2 rounded-lg border border-blue-100 bg-blue-50 p-3">
                                                <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
                                                    {inquiry.admin_note}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-4">
                                            <p className="mb-2 text-xs font-medium text-slate-500">
                                                Penerima dan Status Respons
                                            </p>

                                            <div className="space-y-3">
                                                {inquiry.recipients?.map(
                                                    (recipient) => (
                                                        <div
                                                            key={recipient.id}
                                                            className="rounded-lg border border-slate-200 bg-white p-3"
                                                        >
                                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                                <div>
                                                                    <p className="font-medium text-slate-800">
                                                                        {recipient
                                                                            .user
                                                                            ?.name ??
                                                                            "Pengguna"}
                                                                    </p>

                                                                    <p className="mt-1 text-xs text-slate-500">
                                                                        {recipient.recipient_role ===
                                                                        "mentor"
                                                                            ? "Mentor"
                                                                            : "Mentee"}
                                                                    </p>
                                                                </div>

                                                                <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                                                                    {recipient.response_status ===
                                                                    "responded"
                                                                        ? "Sudah Merespons"
                                                                        : recipient.response_status ===
                                                                            "no_response"
                                                                          ? "Tidak Merespons"
                                                                          : "Menunggu Respons"}
                                                                </span>
                                                            </div>

                                                            {recipient.response && (
                                                                <div className="mt-3">
                                                                    <p className="text-xs font-medium text-slate-500">
                                                                        Respons
                                                                    </p>

                                                                    <div className="mt-1 rounded-lg bg-slate-50 p-3">
                                                                        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
                                                                            {
                                                                                recipient.response
                                                                            }
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            )}

                                                            {recipient.responded_at && (
                                                                <p className="mt-2 text-xs text-slate-500">
                                                                    Direspons:{" "}
                                                                    {new Intl.DateTimeFormat(
                                                                        "id-ID",
                                                                        {
                                                                            dateStyle:
                                                                                "long",
                                                                            timeStyle:
                                                                                "short",
                                                                            timeZone:
                                                                                "Asia/Jakarta",
                                                                        },
                                                                    ).format(
                                                                        new Date(
                                                                            recipient.responded_at,
                                                                        ),
                                                                    )}{" "}
                                                                    WIB
                                                                </p>
                                                            )}

                                                            {recipient
                                                                .evidence_paths
                                                                ?.length >
                                                                0 && (
                                                                <div className="mt-3">
                                                                    <p className="text-xs font-medium text-slate-500">
                                                                        Bukti
                                                                        Pendukung
                                                                    </p>

                                                                    <div className="mt-2 space-y-2">
                                                                        {recipient.evidence_paths.map(
                                                                            (
                                                                                evidence,
                                                                                index,
                                                                            ) => (
                                                                                <div
                                                                                    key={
                                                                                        evidence.public_id ??
                                                                                        index
                                                                                    }
                                                                                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3"
                                                                                >
                                                                                    <div className="min-w-0">
                                                                                        <p className="break-all text-sm font-medium text-slate-700">
                                                                                            {evidence.original_name ??
                                                                                                `Bukti ${index + 1}`}
                                                                                        </p>
                                                                                    </div>

                                                                                    <a
                                                                                        href={
                                                                                            evidence.url
                                                                                        }
                                                                                        target="_blank"
                                                                                        rel="noopener noreferrer"
                                                                                        className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
                                                                                    >
                                                                                        Buka
                                                                                        Bukti
                                                                                        <span aria-hidden="true"></span>
                                                                                    </a>
                                                                                </div>
                                                                            ),
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    ),
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="mt-4 rounded-lg border border-dashed border-slate-300 p-6 text-center">
                                <p className="text-sm text-slate-500">
                                    Belum ada permintaan keterangan yang dikirim
                                    untuk kasus ini.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Keputusan Admin */}
                    <div className="mb-5 rounded-xl border border-slate-300 bg-white p-4 shadow-sm md:p-5">
                        <div className="mb-4 flex items-center gap-2">
                            <span className="h-5 w-1 rounded-full bg-blue-500"></span>
                            <h2 className="text-base font-semibold text-slate-800">
                                Keputusan Peninjauan Admin
                            </h2>
                        </div>

                        <p className="mb-4 text-sm leading-relaxed text-slate-500">
                            Setelah memeriksa informasi sesi, keterangan, dan
                            bukti yang tersedia, admin dapat menentukan hasil
                            peninjauan kasus.
                        </p>

                        {caseData.resolved_at ? (
                            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                                <p className="text-sm font-medium text-slate-700">
                                    Kasus ini sudah selesai ditinjau.
                                </p>
                                <p className="mt-1 text-sm text-slate-500">
                                    Keputusan: {caseData.decision ?? "-"}
                                </p>
                            </div>
                        ) : (
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    handleSubmitDecision();
                                }}
                                className="space-y-4"
                            >
                                <div>
                                    <label
                                        htmlFor="decision"
                                        className="mb-2 block text-sm font-medium text-slate-700"
                                    >
                                        Hasil Peninjauan
                                    </label>

                                    <select
                                        id="decision"
                                        value={decisionData.decision}
                                        onChange={(e) =>
                                            setDecisionData(
                                                "decision",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        required
                                    >
                                        <option value="">
                                            Pilih hasil peninjauan
                                        </option>
                                        <option value="sesi_selesai">
                                            Sesi Selesai
                                        </option>
                                        <option value="mentor_no_show">
                                            Mentor Tidak Hadir
                                        </option>
                                        <option value="mentee_no_show">
                                            Mentee Tidak Hadir
                                        </option>
                                        <option value="tidak_dapat_disimpulkan">
                                            Tidak Dapat Disimpulkan
                                        </option>
                                        <option value="perlu_ditinjau">
                                            Perlu Ditinjau Kembali
                                        </option>
                                    </select>

                                    {decisionErrors.decision && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {decisionErrors.decision}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label
                                        htmlFor="decision_admin_note"
                                        className="mb-2 block text-sm font-medium text-slate-700"
                                    >
                                        Alasan dan Catatan Keputusan
                                    </label>

                                    <textarea
                                        id="decision_admin_note"
                                        value={decisionData.admin_note}
                                        onChange={(e) =>
                                            setDecisionData(
                                                "admin_note",
                                                e.target.value,
                                            )
                                        }
                                        rows={4}
                                        maxLength={5000}
                                        required
                                        placeholder="Tuliskan alasan keputusan berdasarkan hasil pemeriksaan keterangan dan bukti yang tersedia."
                                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                    />

                                    {decisionErrors.admin_note && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {decisionErrors.admin_note}
                                        </p>
                                    )}
                                </div>

                                <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                                    <p className="text-sm leading-relaxed text-amber-800">
                                        Pastikan keputusan didasarkan pada
                                        informasi dan bukti yang tersedia. Jika
                                        bukti belum cukup, admin dapat memilih
                                        Perlu Ditinjau Kembali. Keputusan
                                        tersebut tidak menutup kasus.
                                    </p>
                                </div>

                                <div className="flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={
                                            decisionProcessing ||
                                            !decisionData.decision ||
                                            !decisionData.admin_note.trim()
                                        }
                                        className="rounded-lg bg-[#6594B1] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#527E99] disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        {decisionProcessing
                                            ? "Menyimpan..."
                                            : "Simpan Keputusan"}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
