<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\UnresolvedCaseInquiry;
use App\Models\UnresolvedSessionCase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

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
            if ($case->resolved_at !== null || $case->decision !== null) {
                throw ValidationException::withMessages([
                    'recipient' => 'Kasus ini sudah ditutup atau telah memiliki keputusan.',
                ]);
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
}