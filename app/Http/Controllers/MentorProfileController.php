<?php

namespace App\Http\Controllers;

use App\Models\MentoringSession;
use App\Models\MentorProfile;
use App\Models\UnresolvedCaseInquiryRecipient;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class MentorProfileController extends Controller
{
    // Buka halaman Dashboard Mentor
    public function dashboard()
    {
        if (Auth::user()?->role === 'admin') {
            return redirect()->route('admin.dashboard');
        }

        $mentorProfile = MentorProfile::where('user_id', Auth::id())->first();

        $requests = MentoringSession::with('student')
            ->where('mentor_id', Auth::id())
            ->where('status', 'diajukan')
            ->orderBy('schedule_time', 'asc')
            ->get();

        $requests->each(function (MentoringSession $session) {
            $session->payment_dp_proof = $session->payment_dp_proof
                ? route('session.proof', ['id' => $session->id, 'type' => 'dp'])
                : null;
        });

        $refundRequests = MentoringSession::query()
            ->where('mentor_id', Auth::id())
            ->where('refund_status', 'menunggu')
            ->whereDoesntHave('rescheduleRequests', function ($query) {
                $query
                    ->where('requested_by', 'mentor')
                    ->where('request_type', 'refund_reschedule_offer')
                    ->where('status', 'menunggu_respons');
            })
            ->with(['student:id,name'])
            ->orderBy('refund_deadline', 'asc')
            ->get(['id', 'student_id', 'schedule_time', 'end_time', 'refund_deadline'])
            ->map(static fn (MentoringSession $session): array => [
                'id' => $session->id,
                'schedule_time' => $session->schedule_time
                    ?->copy()
                    ->setTimezone('UTC')
                    ->toISOString(),
                'end_time' => $session->end_time
                    ?->copy()
                    ->setTimezone('UTC')
                    ->toISOString(),
                'refund_deadline' => $session->refund_deadline
                    ?->copy()
                    ->setTimezone('UTC')
                    ->toISOString(),
                'student' => $session->student ? [
                    'id' => $session->student->id,
                    'name' => $session->student->name,
                ] : null,
            ])
            ->values();

        $reportedRefundRequests = MentoringSession::query()
            ->where('mentor_id', Auth::id())
            ->where('refund_status', 'dilaporkan')
            ->with(['student:id,name'])
            ->orderBy('refund_deadline', 'asc')
            ->get(['id', 'student_id', 'schedule_time', 'end_time', 'refund_proof_uploaded_at', 'refund_deadline'])
            ->map(static fn (MentoringSession $session): array => [
                'id' => $session->id,
                'schedule_time' => $session->schedule_time
                    ?->copy()
                    ->setTimezone('UTC')
                    ->toISOString(),
                'end_time' => $session->end_time
                    ?->copy()
                    ->setTimezone('UTC')
                    ->toISOString(),
                'refund_proof_uploaded_at' => $session->refund_proof_uploaded_at
                    ?->copy()
                    ->setTimezone('UTC')
                    ->toISOString(),
                'student' => $session->student ? [
                    'id' => $session->student->id,
                    'name' => $session->student->name,
                ] : null,
            ])
            ->values();

        $studentCancelledSessions = MentoringSession::query()
            ->where('mentor_id', Auth::id())
            ->where('status', 'dibatalkan')
            ->where('cancelled_by', 'mentee')
            ->where('refund_status', 'tidak_berlaku')
            ->where('updated_at', '>=', now()->subDays(7))
            ->with(['student:id,name'])
            ->orderByDesc('updated_at')
            ->limit(20)
            ->get(['id', 'student_id', 'schedule_time', 'end_time', 'cancellation_reason', 'is_free_session'])
            ->map(static fn (MentoringSession $session): array => [
                'id' => $session->id,
                'schedule_time' => $session->schedule_time
                    ?->copy()
                    ->setTimezone('UTC')
                    ->toISOString(),
                'end_time' => $session->end_time
                    ?->copy()
                    ->setTimezone('UTC')
                    ->toISOString(),
                'cancellation_reason' => $session->cancellation_reason,
                'is_free_session' => $session->is_free_session,
                'student' => $session->student ? [
                    'id' => $session->student->id,
                    'name' => $session->student->name,
                ] : null,
            ])
            ->values();

        $confirmedSessions = MentoringSession::query()
            ->where('mentor_id', Auth::id())
            ->whereIn('status', ['dikonfirmasi', 'berlangsung', 'selesai'])
            ->with(['student:id,name', 'noShowReport'])
            ->orderBy('schedule_time', 'asc')
            ->limit(20)
            ->get(['id', 'student_id', 'status', 'schedule_time', 'end_time', 'is_free_session'])
            ->map(static fn (MentoringSession $session): array => [
                'id' => $session->id,
                'status' => $session->status,
                'schedule_time' => $session->schedule_time
                    ?->copy()
                    ->setTimezone('UTC')
                    ->toISOString(),
                'end_time' => $session->end_time
                    ?->copy()
                    ->setTimezone('UTC')
                    ->toISOString(),
                'is_free_session' => $session->is_free_session,
                'no_show_report' => $session->noShowReportPayloadFor((int) Auth::id()),
                'student' => $session->student ? [
                    'id' => $session->student->id,
                    'name' => $session->student->name,
                ] : null,
            ])
            ->values();

        $pendingFinalPayments = MentoringSession::query()
            ->where('mentor_id', Auth::id())
            ->where('payment_final_status', 'menunggu_verifikasi')
            ->with(['student:id,name'])
            ->orderBy('schedule_time', 'asc')
            ->get(['id', 'student_id', 'status', 'schedule_time', 'end_time', 'payment_final_status'])
            ->map(static fn (MentoringSession $session): array => [
                'id' => $session->id,
                'status' => $session->status,
                'schedule_time' => $session->schedule_time
                    ?->copy()
                    ->setTimezone('UTC')
                    ->toISOString(),
                'end_time' => $session->end_time
                    ?->copy()
                    ->setTimezone('UTC')
                    ->toISOString(),
                'payment_final_status' => $session->payment_final_status,
                'student' => $session->student ? [
                    'id' => $session->student->id,
                    'name' => $session->student->name,
                ] : null,
            ])
            ->values();

        $rescheduleOffers = MentoringSession::query()
            ->where('mentor_id', Auth::id())
            ->where('status', 'dibatalkan')
            ->whereHas('rescheduleRequests', function ($query) {
                $query
                    ->where('requested_by', 'mentor')
                    ->where('request_type', 'refund_reschedule_offer')
                    ->where('status', 'menunggu_respons');
            })
            ->with([
                'student:id,name',
                'rescheduleRequests' => function ($query) {
                    $query
                        ->where('requested_by', 'mentor')
                        ->where('request_type', 'refund_reschedule_offer')
                        ->where('status', 'menunggu_respons')
                        ->orderByDesc('id');
                },
            ])
            ->orderBy('schedule_time', 'asc')
            ->get([
                'id',
                'student_id',
                'schedule_time',
                'end_time',
                'is_free_session',
                'refund_status',
            ])
            ->map(static function (MentoringSession $session): array {
                $offer = $session->rescheduleRequests->first();

                return [
                    'id' => $session->id,
                    'student' => $session->student ? [
                        'id' => $session->student->id,
                        'name' => $session->student->name,
                    ] : null,
                    'old_schedule_time' => $session->schedule_time
                        ?->copy()
                        ->setTimezone('UTC')
                        ->toISOString(),
                    'new_schedule_time' => $offer?->new_schedule_time
                        ?->copy()
                        ->setTimezone('UTC')
                        ->toISOString(),
                    'new_end_time' => $offer?->new_end_time
                        ?->copy()
                        ->setTimezone('UTC')
                        ->toISOString(),
                    'reason' => $offer?->reason,
                    'respond_deadline' => $offer?->respond_deadline
                        ?->copy()
                        ->setTimezone('UTC')
                        ->toISOString(),
                    'is_free_session' => $session->is_free_session,
                ];
            })
            ->values();

        // Hitung saldo poin mentor.
        $pointsBalance = (int) DB::table('point_transactions')
            ->where('user_id', Auth::id())
            ->selectRaw("
                COALESCE(SUM(
                    CASE
                        WHEN transaction_type IN ('earned_mentoring', 'admin_bonus')
                            THEN amount
                        WHEN transaction_type IN ('redeemed_badge', 'redeemed_merchandise')
                            THEN -amount
                        ELSE 0
                    END
                ), 0) AS balance
            ")
            ->value('balance');

        $unresolvedCaseInquiries = UnresolvedCaseInquiryRecipient::query()
            ->where('user_id', Auth::id())
            ->where('recipient_role', 'mentor')
            ->whereHas('inquiry.unresolvedSessionCase', function ($query) {
                $query->whereNull('resolved_at');
            })
            ->with([
                'inquiry.unresolvedSessionCase.mentoringSession.student',
                'inquiry.unresolvedSessionCase.mentoringSession',
                'inquiry',
            ])
            ->orderByDesc('created_at')
            ->get();

        return Inertia::render('Mentor/Dashboard', [
            'mentorProfile' => $mentorProfile,
            'bookingRequests' => $requests,
            'refundRequests' => $refundRequests,
            'rescheduleOffers' => $rescheduleOffers,
            'reportedRefundRequests' => $reportedRefundRequests,
            'studentCancelledSessions' => $studentCancelledSessions,
            'confirmedSessions' => $confirmedSessions,
            'pendingFinalPayments' => $pendingFinalPayments,
            'pointsBalance' => $pointsBalance,
            'unresolvedCaseInquiries' => $unresolvedCaseInquiries,
        ]);
    }

    // Aksi: update jadwal ketersediaan
    public function updateAvailability(Request $request)
    {
        abort_if($request->user()?->isSuspendedMentor(), 403, 'Akun mentor Anda sedang disuspend.');

        $validated = $request->validate([
            'availability_schedule' => 'present|array',
            'availability_schedule.*.day' => 'required|string|in:senin,selasa,rabu,kamis,jumat,sabtu,minggu',
            'availability_schedule.*.start' => 'required|date_format:H:i',
            'availability_schedule.*.end' => 'required|date_format:H:i|after:availability_schedule.*.start',
            'availability_schedule.*.type' => 'required|in:gratis,berbayar',
            'availability_schedule.*.price' => 'exclude_unless:availability_schedule.*.type,berbayar|required|integer|min:1000',
        ], [
            'availability_schedule.present' => 'Jadwal ketersediaan wajib dikirim.',
            'availability_schedule.array' => 'Format jadwal ketersediaan tidak valid.',
            'availability_schedule.*.day.required' => 'Hari wajib dipilih.',
            'availability_schedule.*.day.string' => 'Hari harus berupa teks.',
            'availability_schedule.*.day.in' => 'Hari harus salah satu dari Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, atau Minggu.',
            'availability_schedule.*.start.required' => 'Waktu mulai wajib diisi.',
            'availability_schedule.*.start.date_format' => 'Waktu mulai harus menggunakan format HH:MM.',
            'availability_schedule.*.end.required' => 'Waktu selesai wajib diisi.',
            'availability_schedule.*.end.date_format' => 'Waktu selesai harus menggunakan format HH:MM.',
            'availability_schedule.*.end.after' => 'Waktu selesai harus setelah waktu mulai.',
            'availability_schedule.*.type.required' => 'Tipe slot wajib dipilih.',
            'availability_schedule.*.type.in' => 'Tipe slot harus Gratis atau Berbayar.',
            'availability_schedule.*.price.required' => 'Harga wajib diisi untuk slot berbayar.',
            'availability_schedule.*.price.integer' => 'Harga slot harus berupa bilangan bulat.',
            'availability_schedule.*.price.min' => 'Harga slot berbayar minimal Rp 1.000.',
        ]);

        $minutes = static function (string $time): int {
            [$hours, $minutes] = array_map('intval', explode(':', $time));

            return ($hours * 60) + $minutes;
        };

        $dayLabels = [
            'senin' => 'Senin',
            'selasa' => 'Selasa',
            'rabu' => 'Rabu',
            'kamis' => 'Kamis',
            'jumat' => 'Jumat',
            'sabtu' => 'Sabtu',
            'minggu' => 'Minggu',
        ];

        $availabilitySchedule = array_values($validated['availability_schedule']);

        foreach ($availabilitySchedule as $firstIndex => $firstSlot) {
            foreach (array_slice($availabilitySchedule, $firstIndex + 1) as $secondSlot) {
                if (
                    $firstSlot['day'] !== $secondSlot['day']
                    || $minutes($firstSlot['start']) >= $minutes($secondSlot['end'])
                    || $minutes($firstSlot['end']) <= $minutes($secondSlot['start'])
                ) {
                    continue;
                }

                return redirect()->back()->withErrors([
                    'availability_schedule' => sprintf(
                        'Jadwal pada hari %s saling tumpang tindih: %s-%s dan %s-%s.',
                        $dayLabels[$firstSlot['day']],
                        $firstSlot['start'],
                        $firstSlot['end'],
                        $secondSlot['start'],
                        $secondSlot['end'],
                    ),
                ]);
            }
        }

        $mentorProfile = MentorProfile::where('user_id', Auth::id())->first();

        if (! $mentorProfile) {
            return redirect()->back()->withErrors([
                'message' => 'Profil mentor belum ditemukan',
            ]);
        }

        $mentorProfile->update([
            'availability_schedule' => array_map(
                static fn (array $slot): array => [
                    'day' => $slot['day'],
                    'start' => $slot['start'],
                    'end' => $slot['end'],
                    'type' => $slot['type'],
                    'price' => $slot['type'] === 'gratis' ? null : (int) $slot['price'],
                ],
                $validated['availability_schedule'],
            ),
        ]);

        return redirect()->back()->with(
            'success',
            'Jadwal ketersediaan berhasil diperbarui'
        );
    }
}
