<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class UnresolvedCaseInquiry extends Model
{
    protected $fillable = [
        'unresolved_session_case_id',
        'stage',
        'admin_note',
        'sent_at',
        'deadline_at',
    ];

    protected function casts(): array
    {
        return [
            'stage' => 'integer',
            'sent_at' => 'datetime',
            'deadline_at' => 'datetime',
        ];
    }

    public function unresolvedSessionCase(): BelongsTo
    {
        return $this->belongsTo(UnresolvedSessionCase::class);
    }

    public function recipients(): HasMany
    {
        return $this->hasMany(UnresolvedCaseInquiryRecipient::class, 'inquiry_id');
    }
}