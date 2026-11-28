<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class UnresolvedCaseInquiryRecipient extends Model
{
    protected $fillable = [
        'inquiry_id',
        'user_id',
        'recipient_role',
        'response_status',
        'response',
        'evidence_paths',
        'responded_at',
    ];

    protected function casts(): array
    {
        return [
            'evidence_paths' => 'array',
            'responded_at' => 'datetime',
        ];
    }

    public function inquiry(): BelongsTo
    {
        return $this->belongsTo(UnresolvedCaseInquiry::class, 'inquiry_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}