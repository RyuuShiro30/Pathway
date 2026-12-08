<?php

namespace Database\Factories;

use App\Models\Course;
use App\Models\CourseMaterial;
use Illuminate\Database\Eloquent\Factories\Factory;

class CourseMaterialFactory extends Factory
{
    protected $model = CourseMaterial::class;

    public function definition(): array
    {
        return [
            'course_id' => Course::factory(),
            'section_name' => 'Modul ' . fake()->numberBetween(1, 5),
            'title' => fake()->sentence(4),
            'sequence_order' => fake()->numberBetween(1, 10),
        ];
    }
}