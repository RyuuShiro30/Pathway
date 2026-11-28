<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('unresolved_case_inquiries', function (Blueprint $table) {
            $table->id();

            $table->foreignId('unresolved_session_case_id')
                ->constrained('unresolved_session_cases')
                ->cascadeOnDelete();

            $table->unsignedTinyInteger('stage');

            $table->text('admin_note');

            $table->timestamp('sent_at');

            $table->timestamp('deadline_at');

            $table->timestamps();

            $table->unique(
                ['unresolved_session_case_id', 'stage'],
                'case_inquiry_stage_unique'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('unresolved_case_inquiries');
    }
};