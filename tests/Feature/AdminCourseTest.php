<?php

namespace Tests\Feature\Admin;

use App\Models\Course;
use App\Models\CourseMaterial;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AdminCourseTest extends TestCase
{
    use RefreshDatabase;

    /**
     * Helper autentikasi Admin.
     * Sesuaikan jika project memakai guard khusus ('admin') atau kolom 'role' pada User.
     */
    protected function actingAsAdmin()
    {
        // Opsi A: Jika memakai kolom role di tabel users
        $admin = User::factory()->create([
            'role' => 'admin',
        ]);

        return $this->actingAs($admin);

        // Opsi B: Jika memakai guard 'admin' (misal App\Models\Admin)
        // $admin = \App\Models\Admin::factory()->create();
        // return $this->actingAs($admin, 'admin');
    }

    public function test_non_admin_cannot_access_admin_courses(): void
    {
        $student = User::factory()->create([
            'role' => 'student',
        ]);

        // Guest dialihkan
        $this->get(route('admin.courses.index'))
            ->assertStatus(302);

        // User non-admin tidak boleh mendapat 200 OK (biasanya 302, 401, 403, atau 404)
        $response = $this->actingAs($student)
            ->get(route('admin.courses.index'));

        $this->assertTrue(
            in_array($response->getStatusCode(), [302, 401, 403, 404]),
            'Expected redirect or error status for non-admin, got: ' . $response->getStatusCode()
        );
    }

    public function test_admin_can_view_courses_index_and_create_form(): void
    {
        $this->actingAsAdmin()
            ->get(route('admin.courses.index'))
            ->assertOk();

        $this->actingAsAdmin()
            ->get(route('admin.courses.create'))
            ->assertOk();
    }

    public function test_admin_can_create_update_toggle_status_and_delete_course(): void
    {
        // 1. Store Course (sesuaikan field wajib sesuai FormRequest di AdminCourseController)
        $storeResponse = $this->actingAsAdmin()
            ->post(route('admin.courses.store'), [
                'title' => 'Fundamental Sistem Informasi',
                'description' => 'Materi pengantar sistem informasi bisnis.',
                'level' => 'beginner',
                'is_published' => false,
            ]);

        $storeResponse->assertSessionHasNoErrors();

        $this->assertDatabaseHas('courses', [
            'title' => 'Fundamental Sistem Informasi',
        ]);

        $course = Course::where('title', 'Fundamental Sistem Informasi')->firstOrFail();

        // 2. Update Course
        $updateResponse = $this->actingAsAdmin()
            ->put(route('admin.courses.update', $course), [
                'title' => 'Fundamental Sistem Informasi (Revisi)',
                'description' => 'Deskripsi diperbarui.',
                'level' => 'intermediate',
                'is_published' => false,
            ]);

        $updateResponse->assertSessionHasNoErrors();

        $this->assertDatabaseHas('courses', [
            'id' => $course->id,
            'title' => 'Fundamental Sistem Informasi (Revisi)',
        ]);

        // 3. Toggle Status Publish
        $initialStatus = (bool) $course->is_published;

        $this->actingAsAdmin()
            ->patch(route('admin.courses.toggle-status', $course))
            ->assertSessionHasNoErrors();

        $this->assertEquals(! $initialStatus, (bool) $course->fresh()->is_published);

        // 4. Delete Course
        $this->actingAsAdmin()
            ->delete(route('admin.courses.destroy', $course))
            ->assertSessionHasNoErrors();

        $this->assertDatabaseMissing('courses', [
            'id' => $course->id,
        ]);
    }

    public function test_admin_can_manage_course_materials_with_shallow_routes(): void
    {
        $course = Course::factory()->create();

        // Index & Create Materials (nested)
        $this->actingAsAdmin()
            ->get(route('admin.courses.materials.index', $course))
            ->assertOk();

        $this->actingAsAdmin()
            ->get(route('admin.courses.materials.create', $course))
            ->assertOk();

        // Store Material (sesuaikan field wajib di AdminMaterialController)
        $storeResponse = $this->actingAsAdmin()
            ->post(route('admin.courses.materials.store', $course), [
                'section_name' => 'Bab 1: Dasar Basis Data',
                'title' => 'Pengenalan ERD',
                'content' => 'Penjelasan entitas, atribut, dan kardinalitas.',
                'sequence_order' => 1,
            ]);

        $storeResponse->assertSessionHasNoErrors();

        $this->assertDatabaseHas('course_materials', [
            'course_id' => $course->id,
            'section_name' => 'Bab 1: Dasar Basis Data',
            'title' => 'Pengenalan ERD',
            'sequence_order' => 1,
        ]);

        $material = CourseMaterial::where('course_id', $course->id)->firstOrFail();

        $this->actingAsAdmin()
            ->get(route('admin.materials.edit', $material))
            ->assertOk();

        // Update Material (shallow route)
        $this->actingAsAdmin()
            ->put(route('admin.materials.update', $material), [
                'section_name' => 'Bab 1: Dasar Basis Data',
                'title' => 'Pengenalan ERD & Relasi',
                'content' => 'Konten materi diperbarui.',
                'sequence_order' => 2,
            ])
            ->assertSessionHasNoErrors();

        $this->assertDatabaseHas('course_materials', [
            'id' => $material->id,
            'title' => 'Pengenalan ERD & Relasi',
            'sequence_order' => 2,
        ]);
    }
}