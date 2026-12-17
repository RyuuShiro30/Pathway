<?php

namespace App\Http\Controllers\Testing;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

/**
 * Controller Seeder Dinamis untuk Playwright QA Suite (587 Test Cases).
 * Disusun 100% sesuai skema tabel pada database/migrations Pathway.
 * Salin file ini ke app/Http/Controllers/Testing/TestingStateController.php
 */
class TestingStateController extends Controller
{
    public function seed(Request $request): JsonResponse
    {
        abort_unless(app()->environment(['local', 'testing']), 403);

        $password = Hash::make($request->input('password', 'Rahasia123'));
        $now = now();

        $studentId = $this->upsertUser($request->input('student_email', 'student.qa@pathway.test'), [
            'name' => 'Budi Santoso QA',
            'role' => 'student',
            'password' => $password,
            'email_verified_at' => $now,
            'bank_name' => 'BCA',
            'bank_account_number' => '1234567890',
            'bank_account_holder' => 'Budi Santoso QA',
        ]);

        $studentOtherId = $this->upsertUser($request->input('student_other_email', 'student2.qa@pathway.test'), [
            'name' => 'Siti Student Lain',
            'role' => 'student',
            'password' => $password,
            'email_verified_at' => $now,
        ]);

        $mentorUserId = $this->upsertUser($request->input('mentor_email', 'mentor.qa@pathway.test'), [
            'name' => 'Andi Mentor Verified',
            'role' => 'mentor',
            'password' => $password,
            'email_verified_at' => $now,
            'bank_name' => 'Mandiri',
            'bank_account_number' => '9876543210',
            'bank_account_holder' => 'Andi Mentor Verified',
        ]);

        $unverifiedMentorUserId = $this->upsertUser('mentor.pending@pathway.test', [
            'name' => 'Calon Mentor Pending',
            'role' => 'student',
            'password' => $password,
            'email_verified_at' => $now,
        ]);

        $suspendedMentorUserId = $this->upsertUser('mentor.suspended@pathway.test', [
            'name' => 'Mentor Suspended QA',
            'role' => 'mentor',
            'password' => $password,
            'email_verified_at' => $now,
        ]);

        $adminId = $this->upsertUser($request->input('admin_email', 'admin.qa@pathway.test'), [
            'name' => 'Admin Pathway QA',
            'role' => 'admin',
            'password' => $password,
            'email_verified_at' => $now,
        ]);

        $defaultSchedule = json_encode([
            ['day' => 'senin', 'start' => '08:00', 'end' => '21:00', 'type' => 'gratis', 'price' => 0],
            ['day' => 'selasa', 'start' => '08:00', 'end' => '21:00', 'type' => 'berbayar', 'price' => 50000],
            ['day' => 'rabu', 'start' => '08:00', 'end' => '21:00', 'type' => 'gratis', 'price' => 0],
            ['day' => 'kamis', 'start' => '08:00', 'end' => '21:00', 'type' => 'berbayar', 'price' => 50000],
            ['day' => 'jumat', 'start' => '08:00', 'end' => '21:00', 'type' => 'gratis', 'price' => 0],
            ['day' => 'sabtu', 'start' => '08:00', 'end' => '21:00', 'type' => 'gratis', 'price' => 0],
            ['day' => 'minggu', 'start' => '08:00', 'end' => '21:00', 'type' => 'gratis', 'price' => 0],
        ]);

        $mentorProfileId = $this->upsertMentorProfile($mentorUserId, [
            'expertise' => 'Laravel, React & System Design',
            'bio' => 'Senior Fullstack Engineer untuk kebutuhan pengujian otomatis.',
            'portfolio_url' => 'https://github.com/RyuuShiro30',
            'discord_room_link' => 'https://discord.gg/pathway-qa',
            'verification_status' => 'verified',
            'mentor_type' => 'paid',
            'price_per_session' => 50000,
            'avg_rating' => 5.00,
            'is_available' => true,
            'is_suspended' => false,
            'availability_schedule' => $defaultSchedule,
        ]);

        $this->upsertMentorProfile($unverifiedMentorUserId, [
            'expertise' => 'UI/UX Design',
            'bio' => 'Mentor masih pending verifikasi admin.',
            'verification_status' => 'pending',
            'mentor_type' => 'free',
            'price_per_session' => 0,
            'is_available' => true,
            'is_suspended' => false,
            'availability_schedule' => $defaultSchedule,
        ]);

        $this->upsertMentorProfile($suspendedMentorUserId, [
            'expertise' => 'DevOps',
            'bio' => 'Mentor sedang dalam masa suspensi.',
            'verification_status' => 'verified',
            'mentor_type' => 'free',
            'price_per_session' => 0,
            'is_available' => true,
            'is_suspended' => true,
            'availability_schedule' => $defaultSchedule,
        ]);

        $courseSlug = 'dasar-laravel-qa';
        $courseId = DB::table('courses')->where('slug', $courseSlug)->value('id');
        if (!$courseId) {
            $courseId = DB::table('courses')->insertGetId([
                'title' => 'Dasar Laravel QA',
                'slug' => $courseSlug,
                'description' => 'Course referensi untuk pengujian otomatis Playwright.',
                'level' => 'beginner',
                'is_published' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        $draftCourseSlug = 'draft-course-qa';
        if (!DB::table('courses')->where('slug', $draftCourseSlug)->exists()) {
            DB::table('courses')->insert([
                'title' => 'Draft Course QA',
                'slug' => $draftCourseSlug,
                'description' => 'Course berstatus draft (tidak boleh tampil di publik).',
                'level' => 'intermediate',
                'is_published' => false,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        $materialId = DB::table('course_materials')->where('course_id', $courseId)->value('id');
        if (!$materialId) {
            $materialId = DB::table('course_materials')->insertGetId([
                'course_id' => $courseId,
                'section_name' => 'Bagian 1: Fundamental',
                'title' => 'Routing & Controller',
                'content_url' => 'https://youtu.be/dQw4w9WgXcQ',
                'content_body' => 'Materi pengantar routing Laravel.',
                'sequence_order' => 1,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        $forumId = DB::table('forums')->where('course_id', $courseId)->value('id');
        if (!$forumId) {
            $forumId = DB::table('forums')->insertGetId([
                'course_id' => $courseId,
                'author_id' => $studentId,
                'title' => 'Diskusi Awal QA',
                'body' => 'Thread diskusi awal untuk testing.',
                'is_solved' => false,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        $journeySlug = 'journey-pertama-qa';
        if (!DB::table('journeys')->where('slug', $journeySlug)->exists()) {
            DB::table('journeys')->insert([
                'author_id' => $studentId,
                'title' => 'Journey Belajar Fullstack QA',
                'slug' => $journeySlug,
                'content' => 'Cerita pengalaman belajar di Pathway.',
                'likes_count' => 0,
                'status' => 'published',
                'allow_comments' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ]);
        }

        return response()->json([
            'student_id' => $studentId,
            'student_other_id' => $studentOtherId,
            'mentor_user_id' => $mentorUserId,
            'mentor_profile_id' => $mentorProfileId,
            'unverified_mentor_user_id' => $unverifiedMentorUserId,
            'suspended_mentor_user_id' => $suspendedMentorUserId,
            'admin_id' => $adminId,
            'course_slug' => $courseSlug,
            'course_id' => $courseId,
            'material_id' => $materialId,
            'draft_course_slug' => $draftCourseSlug,
            'journey_slug' => $journeySlug,
            'forum_id' => $forumId,
        ]);
    }

    public function scenario(Request $request): JsonResponse
    {
        abort_unless(app()->environment(['local', 'testing']), 403);
        $type = $request->input('scenario');
        $now = now();

        if ($type === 'stale_booking_25h_paid') {
            $sessionId = DB::table('mentoring_sessions')->insertGetId([
                'student_id' => $request->input('student_id'),
                'mentor_id' => $request->input('mentor_id'),
                'status' => 'diajukan',
                'schedule_time' => $now->copy()->addDays(2),
                'end_time' => $now->copy()->addDays(2)->addHour(),
                'duration_hours' => 1,
                'payment_dp_status' => 'menunggu_verifikasi',
                'payment_final_status' => 'belum_dibayar',
                'refund_status' => 'tidak_berlaku',
                'is_free_session' => false,
                'price_snapshot' => 50000,
                'created_at' => $now->copy()->subHours(25),
                'updated_at' => $now->copy()->subHours(25),
            ]);
            return response()->json(['session_id' => $sessionId]);
        }

        if ($type === 'completed_session_reviewable') {
            $sessionId = DB::table('mentoring_sessions')->insertGetId([
                'student_id' => $request->input('student_id'),
                'mentor_id' => $request->input('mentor_id'),
                'status' => 'selesai',
                'schedule_time' => $now->copy()->subHours(3),
                'end_time' => $now->copy()->subHours(2),
                'duration_hours' => 1,
                'payment_dp_status' => 'tidak_berlaku',
                'payment_final_status' => 'tidak_berlaku',
                'refund_status' => 'tidak_berlaku',
                'is_free_session' => true,
                'price_snapshot' => 0,
                'created_at' => $now->copy()->subDays(1),
                'updated_at' => $now,
            ]);
            return response()->json(['session_id' => $sessionId]);
        }
        if ($type === 'confirmed_session_reschedule') {
            $scheduleTime = $now->copy()->addDays(2)->setTime(8, 0);

            $sessionId = DB::table('mentoring_sessions')->insertGetId([
                'student_id' => $request->input('student_id'),
                'mentor_id' => $request->input('mentor_id'),
                'status' => 'dikonfirmasi',
                'schedule_time' => $scheduleTime,
                'end_time' => $scheduleTime->copy()->addHour(),
                'duration_hours' => 1,
                'payment_dp_status' => 'tidak_berlaku',
                'payment_final_status' => 'tidak_berlaku',
                'refund_status' => 'tidak_berlaku',
                'is_free_session' => true,
                'price_snapshot' => 0,
                'created_at' => $now,
                'updated_at' => $now,
            ]);

            return response()->json(['session_id' => $sessionId]);
        }
        return response()->json(['status' => 'ok', 'scenario' => $type]);
    }

    public function artisan(Request $request): JsonResponse
    {
        abort_unless(app()->environment(['local', 'testing']), 403);

        $allowed = [
            'bookings:auto-cancel',
            'no-show:finalize',
            'mentors:check-suspensions',
            'refund:auto-confirm',
            'schedule:list',
        ];

        $command = $request->input('command', '');
        abort_unless(in_array($command, $allowed, true), 422, 'Command tidak diizinkan');

        $exitCode = Artisan::call($command);
        return response()->json([
            'exit_code' => $exitCode,
            'output' => Artisan::output(),
        ]);
    }

    private function upsertUser(string $email, array $attributes): int
    {
        $existingId = DB::table('users')->where('email', $email)->value('id');
        if ($existingId) {
            DB::table('users')->where('id', $existingId)->update(array_merge($attributes, ['updated_at' => now()]));
            return (int) $existingId;
        }
        return (int) DB::table('users')->insertGetId(array_merge([
            'email' => $email,
            'created_at' => now(),
            'updated_at' => now(),
        ], $attributes));
    }

    private function upsertMentorProfile(int $userId, array $attributes): int
    {
        $existingId = DB::table('mentor_profiles')->where('user_id', $userId)->value('id');
        if ($existingId) {
            DB::table('mentor_profiles')->where('id', $existingId)->update(array_merge($attributes, ['updated_at' => now()]));
            return (int) $existingId;
        }
        return (int) DB::table('mentor_profiles')->insertGetId(array_merge([
            'user_id' => $userId,
            'created_at' => now(),
            'updated_at' => now(),
        ], $attributes));
    }
}
