<?php

namespace Tests\Feature;

use App\Models\Course;
use App\Models\CourseMaterial;
use App\Models\User;
use App\Models\UserEnrollment;
use App\Models\UserProgress;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CourseTest extends TestCase
{
    use RefreshDatabase;

    public function test_public_can_view_published_courses_on_welcome_and_catalog(): void
    {
        $publishedCourse = Course::factory()->create([
            'title' => 'Belajar PostgreSQL',
            'slug' => 'belajar-postgresql',
            'is_published' => true,
        ]);

        $draftCourse = Course::factory()->create([
            'title' => 'Draft Course Rahasia',
            'slug' => 'draft-course-rahasia',
            'is_published' => false,
        ]);

        // Halaman Welcome (/)
        $this->get('/')
            ->assertOk()
            ->assertSee($publishedCourse->title)
            ->assertDontSee($draftCourse->title);

        // Halaman Katalog (/courses)
        $this->get(route('courses.index'))
            ->assertOk()
            ->assertSee($publishedCourse->title)
            ->assertDontSee($draftCourse->title);
    }

    public function test_public_can_view_published_course_detail_and_cannot_view_draft_course(): void
    {
        $publishedCourse = Course::factory()->create([
            'slug' => 'belajar-laravel-inertia',
            'is_published' => true,
        ]);

        $draftCourse = Course::factory()->create([
            'slug' => 'course-belum-publish',
            'is_published' => false,
        ]);

        $this->get(route('courses.show', ['slug' => $publishedCourse->slug]))
            ->assertOk()
            ->assertSee($publishedCourse->title);

        $this->get(route('courses.show', ['slug' => $draftCourse->slug]))
            ->assertNotFound();
    }

    public function test_guest_cannot_access_learn_page_or_complete_material(): void
    {
        $course = Course::factory()->create([
            'slug' => 'belajar-postgresql',
            'is_published' => true,
        ]);

        $material = CourseMaterial::factory()->create([
            'course_id' => $course->id,
        ]);

        $this->get(route('courses.learn', ['course' => $course->slug]))
            ->assertRedirect(route('login'));

        $this->post(route('courses.materials.complete', [
            'slug' => $course->slug,
            'materialId' => $material->id,
        ]))->assertRedirect(route('login'));
    }

    public function test_authenticated_user_can_access_learn_page_and_auto_creates_enrollment(): void
    {
        $user = User::factory()->create();
        $course = Course::factory()->create([
            'slug' => 'belajar-postgresql',
            'is_published' => true,
        ]);

        CourseMaterial::factory()->create([
            'course_id' => $course->id,
            'sequence_order' => 1,
        ]);

        $this->actingAs($user)
            ->get(route('courses.learn', ['course' => $course->slug]))
            ->assertOk();

        $this->assertDatabaseHas((new UserEnrollment)->getTable(), [
            'user_id' => $user->id,
            'course_id' => $course->id,
            'status' => 'in_progress',
            'progress_percentage' => 0,
        ]);
    }

    public function test_authenticated_user_can_mark_materials_completed_and_finish_course(): void
    {
        $user = User::factory()->create();
        $course = Course::factory()->create([
            'slug' => 'belajar-postgresql',
            'is_published' => true,
        ]);

        $material1 = CourseMaterial::factory()->create([
            'course_id' => $course->id,
            'sequence_order' => 1,
        ]);

        $material2 = CourseMaterial::factory()->create([
            'course_id' => $course->id,
            'sequence_order' => 2,
        ]);

        // 1. Buka halaman learn terlebih dahulu agar UserEnrollment dibuat
        $this->actingAs($user)
            ->get(route('courses.learn', ['course' => $course->slug]))
            ->assertOk();

        $enrollment = UserEnrollment::where('user_id', $user->id)
            ->where('course_id', $course->id)
            ->firstOrFail();

        // 2. Selesaikan materi pertama (1 dari 2 = 50%)
        $this->actingAs($user)
            ->post(route('courses.materials.complete', [
                'slug' => $course->slug,
                'materialId' => $material1->id,
            ]))
            ->assertRedirect()
            ->assertSessionHasNoErrors();

        $this->assertDatabaseHas((new UserProgress)->getTable(), [
            'enrollment_id' => $enrollment->id,
            'material_id' => $material1->id,
            'is_completed' => true,
        ]);

        $this->assertDatabaseHas((new UserEnrollment)->getTable(), [
            'id' => $enrollment->id,
            'progress_percentage' => 50,
            'status' => 'in_progress',
        ]);

        // 3. Selesaikan materi kedua (2 dari 2 = 100% -> status completed)
        $this->actingAs($user)
            ->post(route('courses.materials.complete', [
                'slug' => $course->slug,
                'materialId' => $material2->id,
            ]))
            ->assertRedirect()
            ->assertSessionHasNoErrors();

        $this->assertDatabaseHas((new UserProgress)->getTable(), [
            'enrollment_id' => $enrollment->id,
            'material_id' => $material2->id,
            'is_completed' => true,
        ]);

        $this->assertDatabaseHas((new UserEnrollment)->getTable(), [
            'id' => $enrollment->id,
            'progress_percentage' => 100,
            'status' => 'completed',
        ]);
    }

    public function test_marking_material_completed_without_enrollment_returns_not_found(): void
    {
        $user = User::factory()->create();
        $course = Course::factory()->create([
            'slug' => 'belajar-postgresql',
            'is_published' => true,
        ]);

        $material = CourseMaterial::factory()->create([
            'course_id' => $course->id,
        ]);

        // Tanpa membuka /learn dulu, UserEnrollment belum ada sehingga firstOrFail() menghasilkan 404
        $this->actingAs($user)
            ->post(route('courses.materials.complete', [
                'slug' => $course->slug,
                'materialId' => $material->id,
            ]))
            ->assertNotFound();
    }
}