<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\UnresolvedSessionCase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use App\Services\MentoringSessionCompletionService;

class AdminUnresolvedSessionController extends Controller
{
    public function show(UnresolvedSessionCase $case)
    {
        $case->load([
            'mentoringSession.student',
            'mentoringSession.mentor.mentorProfile',
            'mentoringSession.rescheduleRequests.requester',
            'mentoringSession.noShowReport',
            'reviewer',
            'inquiries.recipients.user',
        ]);

        return Inertia::render('Admin/Session/Unresolved/Show', [
            'case' => $case,
        ]);
    }

    public function storeInquiry(Request $request, UnresolvedSessionCase $case)
    {
        $validated = $request->validate([
            'recipient' => ['required', 'in:mentor,mentee,both'],
            'admin_note' => ['required', 'string', 'max:5000'],
        ]);

        DB::transaction(function () use ($case, $validated) {
            $case = UnresolvedSessionCase::whereKey($case->id)
                ->lockForUpdate()
                ->firstOrFail();
            if ($case->resolved_at !== null) {
                throw ValidationException::withMessages([
                    'recipient' => 'Kasus ini sudah ditutup dan tidak menerima klarifikasi lagi.',
                ]);
            }

            // Ambil tahap klarifikasi sebelumnya beserta seluruh penerimanya.
            $previousInquiry = $case->inquiries()
                ->with('recipients')
                ->orderByDesc('stage')
                ->first();

            // Tahap berikutnya hanya dapat dikirim jika semua penerima
            // sudah merespons atau tenggat 48 jam telah berakhir.
            if ($previousInquiry) {
                $allResponded = $previousInquiry->recipients->isNotEmpty()
                    && $previousInquiry->recipients->every(
                        fn ($recipient) => $recipient->response_status === 'responded'
                    );

                $deadlinePassed = $previousInquiry->deadline_at
                    && now()->greaterThanOrEqualTo($previousInquiry->deadline_at);

                if (! $allResponded && ! $deadlinePassed) {
                    throw ValidationException::withMessages([
                        'recipient' => 'Tahap klarifikasi sebelumnya masih berlangsung. Tunggu seluruh respons diterima atau tenggat 48 jam berakhir.',
                    ]);
                }
            }

            $stage = $case->inquiries()->count() + 1;

            if ($stage > 2) {
                throw ValidationException::withMessages([
                    'recipient' => 'Maksimal dua tahap klarifikasi untuk satu kasus.',
                ]);
            }

            $session = $case->mentoringSession;

            $recipients = [];

            if (in_array($validated['recipient'], ['mentor', 'both'])) {
                $recipients[] = [
                    'user_id' => $session->mentor->id,
                    'recipient_role' => 'mentor',
                ];
            }

            if (in_array($validated['recipient'], ['mentee', 'both'])) {
                $recipients[] = [
                    'user_id' => $session->student->id,
                    'recipient_role' => 'mentee',
                ];
            }

            $now = now();

            $inquiry = $case->inquiries()->create([
                'stage' => $stage,
                'admin_note' => $validated['admin_note'],
                'sent_at' => $now,
                'deadline_at' => $now->copy()->addHours(48),
            ]);

            $inquiry->recipients()->createMany($recipients);
        });

        return back()->with('success', 'Permintaan klarifikasi berhasil dikirim.');
    }

    public function storeDecision(
        Request $request,
        UnresolvedSessionCase $case,
        MentoringSessionCompletionService $completionService
    ) {
        $validated = $request->validate([
            'decision' => [
                'required',
                'in:sesi_selesai,mentor_no_show,mentee_no_show,tidak_dapat_disimpulkan,perlu_ditinjau',
            ],
            'admin_note' => ['required', 'string', 'max:5000'],
        ]);

        DB::transaction(function () use ($case, $validated, $completionService) {
            $case = UnresolvedSessionCase::query()
                ->whereKey($case->id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($case->resolved_at !== null) {
                throw ValidationException::withMessages([
                    'decision' => 'Kasus ini sudah memiliki keputusan dan tidak dapat diproses kembali.',
                ]);
            }

            // Keputusan final hanya dapat diberikan setelah klarifikasi selesai
            // atau tenggat 48 jam tahap terakhir berakhir.
            if ($validated['decision'] !== 'perlu_ditinjau') {
                $latestInquiry = $case->inquiries()
                    ->with('recipients')
                    ->orderByDesc('stage')
                    ->first();

                if ($latestInquiry) {
                    $allResponded = $latestInquiry->recipients->isNotEmpty()
                        && $latestInquiry->recipients->every(
                            fn ($recipient) => $recipient->response_status === 'responded'
                        );

                    $deadlinePassed = $latestInquiry->deadline_at
                        && now()->greaterThanOrEqualTo($latestInquiry->deadline_at);

                    if (! $allResponded && ! $deadlinePassed) {
                        throw ValidationException::withMessages([
                            'decision' => 'Keputusan final belum dapat diberikan karena proses klarifikasi masih berlangsung.',
                        ]);
                    }
                }
            }
            $session = $case->mentoringSession()
                ->lockForUpdate()
                ->firstOrFail();
            $session->load('student');

            if (
                $session->status !== 'dikonfirmasi'
                || ! $session->end_time
                || $session->end_time->gte(now()->subHours(24))
                || $session->noShowReport()->exists()
                || $session->rescheduleRequests()
                    ->where('status', 'menunggu_respons')
                    ->exists()
            ) {
                throw ValidationException::withMessages([
                    'decision' => 'Sesi tidak lagi memenuhi syarat untuk diputuskan melalui proses klarifikasi.',
                ]);
            }

            $now = now();

            $isFinalDecision = $validated['decision'] !== 'perlu_ditinjau';

            // Jika Admin menyimpulkan sesi benar-benar telah berlangsung.
            if ($validated['decision'] === 'sesi_selesai') {
                $session->update([
                    'status' => 'selesai',
                ]);

                // Jalankan efek bisnis yang sama dengan penyelesaian sesi oleh mentor.
                $completionService->applyCompletionEffects($session);
            }

            $case->update([
                'decision' => $validated['decision'],
                'admin_note' => $validated['admin_note'],
                'reviewed_by' => Auth::id(),
                'reviewed_at' => $now,
                'resolved_at' => $isFinalDecision ? $now : null,
            ]);
        });

        return back()->with('success', 'Keputusan pemeriksaan berhasil disimpan.');
    }
}