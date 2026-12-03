<?php

namespace Tests\Feature;

use App\Models\MentoringSession;
use App\Models\UnresolvedSessionCase;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Notification;

class AdminUnresolvedSessionTest extends TestCase
{
    use RefreshDatabase;

    private function createAdmin(): User
    {
        return User::factory()->admin()->create();
    }

    private function createMentor(): User
    {
        return User::factory()->mentor()->create();
    }

    private function createStudent(): User
    {
        return User::factory()->student()->create();
    }

    private function createSession(
        User $student,
        User $mentor
    ): MentoringSession {
        $scheduleTime = now()->subDays(3);

        return MentoringSession::query()->create([
            'student_id' => $student->id,
            'mentor_id' => $mentor->id,
            'status' => 'dikonfirmasi',
            'schedule_time' => $scheduleTime,
            'end_time' => $scheduleTime->copy()->addHour(),
            'duration_hours' => 1,
            'is_free_session' => true,
            'price_snapshot' => 0,
            'payment_dp_status' => 'tidak_berlaku',
            'refund_status' => 'tidak_berlaku',
        ]);
    }

    private function createUnresolvedCase(
        MentoringSession $session
    ): UnresolvedSessionCase {
        return UnresolvedSessionCase::query()->create([
            'mentoring_session_id' => $session->id,
            'status' => 'perlu_ditinjau',
        ]);
    }

    public function test_admin_can_send_first_inquiry_to_both_parties(): void
    {
        $admin = $this->createAdmin();
        $mentor = $this->createMentor();
        $student = $this->createStudent();

        $session = $this->createSession($student, $mentor);
        $case = $this->createUnresolvedCase($session);

        $this->travelTo(Carbon::parse('2026-12-03 13:00:00'));

        $response = $this->actingAs($admin)->post(
            route('admin.unresolved-sessions.inquiries.store', $case->id),
            [
                'recipient' => 'both',
                'admin_note' => 'Mohon berikan keterangan terkait pelaksanaan sesi mentoring.',
            ],
        );

        $response->assertRedirect();

        $this->assertDatabaseHas('unresolved_case_inquiries', [
            'unresolved_session_case_id' => $case->id,
            'stage' => 1,
            'admin_note' => 'Mohon berikan keterangan terkait pelaksanaan sesi mentoring.',
        ]);

        $inquiry = $case->inquiries()->firstOrFail();

        $this->assertEquals(
            Carbon::parse('2026-12-05 13:00:00')->timestamp,
            $inquiry->deadline_at->timestamp
        );

        $this->assertDatabaseHas('unresolved_case_inquiry_recipients', [
            'inquiry_id' => $inquiry->id,
            'user_id' => $mentor->id,
            'recipient_role' => 'mentor',
            'response_status' => 'waiting',
        ]);

        $this->assertDatabaseHas('unresolved_case_inquiry_recipients', [
            'inquiry_id' => $inquiry->id,
            'user_id' => $student->id,
            'recipient_role' => 'mentee',
            'response_status' => 'waiting',
        ]);
    }

    public function test_admin_cannot_send_second_inquiry_while_first_inquiry_is_still_active(): void
    {
        $admin = $this->createAdmin();
        $mentor = $this->createMentor();
        $student = $this->createStudent();

        $session = $this->createSession($student, $mentor);
        $case = $this->createUnresolvedCase($session);

        $this->travelTo(Carbon::parse('2026-12-03 13:00:00'));

        // Kirim klarifikasi tahap pertama.
        $this->actingAs($admin)->post(
            route('admin.unresolved-sessions.inquiries.store', $case->id),
            [
                'recipient' => 'both',
                'admin_note' => 'Mohon berikan keterangan terkait sesi mentoring.',
            ],
        )->assertRedirect();

        // Coba kirim klarifikasi tahap kedua sebelum ada respons
        // dan sebelum batas waktu 48 jam terlewati.
        $response = $this->actingAs($admin)->post(
            route('admin.unresolved-sessions.inquiries.store', $case->id),
            [
                'recipient' => 'both',
                'admin_note' => 'Mohon berikan klarifikasi tambahan.',
            ],
        );

        $response->assertSessionHasErrors();

        // Seharusnya hanya ada satu klarifikasi.
        $this->assertDatabaseCount('unresolved_case_inquiries', 1);
    }

    public function test_admin_can_send_second_inquiry_after_first_deadline_passes(): void
    {
        $admin = $this->createAdmin();
        $mentor = $this->createMentor();
        $student = $this->createStudent();

        $session = $this->createSession($student, $mentor);
        $case = $this->createUnresolvedCase($session);

        $this->travelTo(Carbon::parse('2026-12-03 13:00:00'));

        // Kirim klarifikasi tahap pertama.
        $this->actingAs($admin)->post(
            route('admin.unresolved-sessions.inquiries.store', $case->id),
            [
                'recipient' => 'both',
                'admin_note' => 'Mohon berikan keterangan terkait sesi mentoring.',
            ],
        )->assertRedirect();

        // Waktu sudah melewati batas 48 jam.
        $this->travelTo(Carbon::parse('2026-12-05 13:01:00'));

        // Admin mengirim klarifikasi tahap kedua.
        $response = $this->actingAs($admin)->post(
            route('admin.unresolved-sessions.inquiries.store', $case->id),
            [
                'recipient' => 'both',
                'admin_note' => 'Mohon berikan klarifikasi tambahan.',
            ],
        );

        $response->assertRedirect();

        $this->assertDatabaseCount('unresolved_case_inquiries', 2);

        $this->assertDatabaseHas('unresolved_case_inquiries', [
            'unresolved_session_case_id' => $case->id,
            'stage' => 2,
            'admin_note' => 'Mohon berikan klarifikasi tambahan.',
        ]);
    }

    public function test_admin_cannot_send_third_inquiry(): void
    {
        $admin = $this->createAdmin();
        $mentor = $this->createMentor();
        $student = $this->createStudent();

        $session = $this->createSession($student, $mentor);
        $case = $this->createUnresolvedCase($session);

        $this->travelTo(Carbon::parse('2026-12-03 13:00:00'));

        // Klarifikasi tahap pertama.
        $this->actingAs($admin)->post(
            route('admin.unresolved-sessions.inquiries.store', $case->id),
            [
                'recipient' => 'both',
                'admin_note' => 'Klarifikasi tahap pertama.',
            ],
        )->assertRedirect();

        // Lewati deadline tahap pertama.
        $this->travelTo(Carbon::parse('2026-12-05 13:01:00'));

        // Klarifikasi tahap kedua.
        $this->actingAs($admin)->post(
            route('admin.unresolved-sessions.inquiries.store', $case->id),
            [
                'recipient' => 'both',
                'admin_note' => 'Klarifikasi tahap kedua.',
            ],
        )->assertRedirect();

        // Lewati deadline tahap kedua.
        $this->travelTo(Carbon::parse('2026-12-07 13:02:00'));

        // Coba mengirim klarifikasi tahap ketiga.
        $response = $this->actingAs($admin)->post(
            route('admin.unresolved-sessions.inquiries.store', $case->id),
            [
                'recipient' => 'both',
                'admin_note' => 'Klarifikasi tahap ketiga.',
            ],
        );

        $response->assertSessionHasErrors();

        $this->assertDatabaseCount('unresolved_case_inquiries', 2);
    }

    public function test_admin_can_decide_session_was_completed(): void
    {
        Notification::fake();

        $admin = $this->createAdmin();
        $mentor = $this->createMentor();
        $student = $this->createStudent();

        $session = $this->createSession($student, $mentor);
        $case = $this->createUnresolvedCase($session);

        $response = $this->actingAs($admin)->patch(
            route('admin.unresolved-sessions.decision', $case->id),
            [
                'decision' => 'sesi_selesai',
                'admin_note' => 'Berdasarkan hasil klarifikasi dan bukti yang diperiksa, sesi dinyatakan telah selesai.',
            ],
        );

        $response->assertRedirect();

        // Pastikan status sesi berubah menjadi selesai.
        $this->assertDatabaseHas('mentoring_sessions', [
            'id' => $session->id,
            'status' => 'selesai',
        ]);

        // Pastikan keputusan dan identitas admin tercatat.
        $this->assertDatabaseHas('unresolved_session_cases', [
            'id' => $case->id,
            'decision' => 'sesi_selesai',
            'reviewed_by' => $admin->id,
        ]);

        // Pastikan mentor menerima 100 poin dari sesi gratis.
        $this->assertDatabaseHas('point_transactions', [
            'user_id' => $mentor->id,
            'amount' => 100,
            'transaction_type' => 'earned_mentoring',
            'related_id' => $session->id,
        ]);

        // Pastikan mentee menerima notifikasi untuk memberikan ulasan.
        Notification::assertSentTo(
            $student,
            \App\Notifications\SessionEvent::class
        );
    }

    public function test_admin_can_record_no_show_and_inconclusive_decisions_without_automatic_penalties(): void
    {
        $admin = $this->createAdmin();
        $mentor = $this->createMentor();
        $student = $this->createStudent();

        $session = $this->createSession($student, $mentor);
        $case = $this->createUnresolvedCase($session);

        // Keputusan mentor tidak hadir.
        $this->actingAs($admin)->patch(
            route('admin.unresolved-sessions.decision', $case->id),
            [
                'decision' => 'mentor_no_show',
                'admin_note' => 'Berdasarkan pemeriksaan bukti, mentor dinyatakan tidak hadir.',
            ],
        )->assertRedirect();

        $this->assertDatabaseHas('unresolved_session_cases', [
            'id' => $case->id,
            'decision' => 'mentor_no_show',
        ]);

        $this->assertDatabaseHas('mentoring_sessions', [
            'id' => $session->id,
            'status' => 'dikonfirmasi',
        ]);

        // Tidak boleh membuat laporan no-show otomatis.
        $this->assertDatabaseMissing('no_show_reports', [
            'session_id' => $session->id,
        ]);

        // Buat kasus baru untuk menguji keputusan tidak dapat disimpulkan.
        $student2 = $this->createStudent();
        $mentor2 = $this->createMentor();
        $session2 = $this->createSession($student2, $mentor2);
        $case2 = $this->createUnresolvedCase($session2);

        $this->actingAs($admin)->patch(
            route('admin.unresolved-sessions.decision', $case2->id),
            [
                'decision' => 'tidak_dapat_disimpulkan',
                'admin_note' => 'Bukti dari kedua pihak belum cukup untuk menentukan pihak yang bertanggung jawab.',
            ],
        )->assertRedirect();

        $this->assertDatabaseHas('unresolved_session_cases', [
            'id' => $case2->id,
            'decision' => 'tidak_dapat_disimpulkan',
        ]);

        $this->assertDatabaseHas('mentoring_sessions', [
            'id' => $session2->id,
            'status' => 'dikonfirmasi',
        ]);

        $this->assertDatabaseMissing('no_show_reports', [
            'session_id' => $session2->id,
        ]);
    }

    public function test_perlu_ditinjau_keeps_case_open_without_changing_session_status(): void
    {
        $admin = $this->createAdmin();
        $mentor = $this->createMentor();
        $student = $this->createStudent();

        $session = $this->createSession($student, $mentor);
        $case = $this->createUnresolvedCase($session);

        $this->actingAs($admin)->patch(
            route('admin.unresolved-sessions.decision', $case->id),
            [
                'decision' => 'perlu_ditinjau',
                'admin_note' => 'Kasus masih memerlukan pemeriksaan lebih lanjut.',
            ],
        )->assertRedirect();

        $this->assertDatabaseHas('unresolved_session_cases', [
            'id' => $case->id,
            'decision' => 'perlu_ditinjau',
            'resolved_at' => null,
            'reviewed_by' => $admin->id,
        ]);

        $this->assertDatabaseHas('mentoring_sessions', [
            'id' => $session->id,
            'status' => 'dikonfirmasi',
        ]);

        $this->assertDatabaseMissing('no_show_reports', [
            'session_id' => $session->id,
        ]);
    }
}
