<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('unresolved_case_inquiry_recipients', function (Blueprint $table) {
            $table->id();

            $table->foreignId('inquiry_id')
                ->constrained('unresolved_case_inquiries')
                ->cascadeOnDelete();

            $table->foreignId('user_id')
                ->constrained('users')
                ->cascadeOnDelete();

            $table->string('recipient_role');

            $table->string('response_status')->default('waiting');

            $table->text('response')->nullable();

            $table->json('evidence_paths')->nullable();

            $table->timestamp('responded_at')->nullable();

            $table->timestamps();

            $table->unique(
                ['inquiry_id', 'user_id'],
                'inquiry_recipient_unique'
            );
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('unresolved_case_inquiry_recipients');
    }
};