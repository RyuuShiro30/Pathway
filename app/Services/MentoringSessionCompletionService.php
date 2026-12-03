<?php

namespace App\Services;

use App\Models\MentoringSession;
use App\Notifications\SessionEvent;
use Illuminate\Support\Facades\DB;

class MentoringSessionCompletionService
{
    /**
     * Menjalankan efek bisnis setelah sesi berhasil diselesaikan.
     * Pemanggil harus menjalankannya di dalam transaksi database.
     */
    public function applyCompletionEffects(MentoringSession $session): void
    {
        // Poin hanya diberikan untuk sesi mentoring gratis.
        // Pastikan tidak ada pemberian poin ganda.
        if ($session->is_free_session) {
            $alreadyAwarded = DB::table('point_transactions')
                ->where('user_id', $session->mentor_id)
                ->where('transaction_type', 'earned_mentoring')
                ->where('related_id', $session->id)
                ->exists();

            if (! $alreadyAwarded) {
                DB::table('point_transactions')->insert([
                    'user_id' => $session->mentor_id,
                    'amount' => 100,
                    'transaction_type' => 'earned_mentoring',
                    'description' => 'Poin dari sesi mentoring gratis #'.$session->id,
                    'related_id' => $session->id,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }
        }

        // Mentee mendapatkan notifikasi untuk memberikan ulasan.
        $session->student?->notify(
            new SessionEvent(
                'Menunggu Ulasan: sesi mentoring Anda sudah selesai. Beri rating dan ulasan untuk mentor.',
                '/sessions/'.$session->id.'/review'
            )
        );
    }
}
