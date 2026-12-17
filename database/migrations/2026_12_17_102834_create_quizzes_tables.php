<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quizzes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('course_material_id')
                ->unique()
                ->constrained('course_materials')
                ->cascadeOnDelete();
            $table->string('title');
            $table->unsignedTinyInteger('passing_score')->default(75);
            $table->boolean('is_required')->default(true);
            $table->timestamps();
        });

        Schema::create('quiz_questions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('quiz_id')
                ->constrained('quizzes')
                ->cascadeOnDelete();
            $table->text('question_text');
            // Format JSON: [{"key":"a","text":"..."}, {"key":"b","text":"..."}]
            $table->json('options');
            $table->string('correct_option', 10);
            $table->unsignedInteger('sequence_order')->default(1);
            $table->timestamps();
        });

        Schema::create('quiz_attempts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('quiz_id')->constrained('quizzes')->cascadeOnDelete();
            // Format JSON: {"<question_id>": "a", ...}
            $table->json('answers');
            $table->unsignedInteger('correct_count')->default(0);
            $table->unsignedInteger('total_questions')->default(0);
            $table->unsignedTinyInteger('score')->default(0);
            $table->boolean('is_passed')->default(false);
            $table->timestamps();

            $table->index(['user_id', 'quiz_id', 'is_passed']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quiz_attempts');
        Schema::dropIfExists('quiz_questions');
        Schema::dropIfExists('quizzes');
    }
};