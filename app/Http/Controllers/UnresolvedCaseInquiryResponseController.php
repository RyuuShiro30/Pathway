<?php

namespace App\Http\Controllers;

use App\Models\UnresolvedCaseInquiryRecipient;
use App\Models\UnresolvedCaseInquiry;
use Cloudinary\Cloudinary;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class UnresolvedCaseInquiryResponseController extends Controller
{
    public function show(UnresolvedCaseInquiryRecipient $recipient)
    {
        abort_unless(
            $recipient->user_id === auth()->id() &&
                in_array($recipient->recipient_role, ['mentor', 'mentee']),
            403
        );

        $recipient->load([
            'inquiry.unresolvedSessionCase.mentoringSession.student',
            'inquiry.unresolvedSessionCase.mentoringSession.mentor',
            'inquiry',
        ]);

        $case = $recipient->inquiry->unresolvedSessionCase;

        abort_if($case->resolved_at !== null, 403);

        $page = $recipient->recipient_role === 'mentee'
            ? 'Student/UnresolvedInquiryResponse'
            : 'Mentor/UnresolvedInquiryResponse';

        return Inertia::render($page, [
            'recipient' => $recipient,
        ]);
    }

    public function store(Request $request, UnresolvedCaseInquiryRecipient $recipient)
    {
        // Pastikan permintaan klarifikasi ditujukan kepada user yang login
        if ($recipient->user_id !== $request->user()->id) {
            abort(403);
        }

        $recipient->load('inquiry.unresolvedSessionCase');

        $inquiry = $recipient->inquiry;
        $case = $inquiry->unresolvedSessionCase;

        // Respons hanya dapat dikirim dalam batas waktu 48 jam.
        if ($inquiry->deadline_at && now()->gt($inquiry->deadline_at)) {
            throw ValidationException::withMessages([
                'response' => 'Batas waktu klarifikasi 48 jam telah berakhir.',
            ]);
        }

        // Kasus yang telah ditutup tidak dapat direspons
        if ($case->resolved_at !== null) {
            throw ValidationException::withMessages([
                'response' => 'Kasus ini telah ditutup.',
            ]);
        }

        // Penerima yang telah merespons tidak dapat mengirim ulang
        if ($recipient->response_status === 'responded') {
            throw ValidationException::withMessages([
                'response' => 'Anda telah mengirim respons untuk permintaan ini.',
            ]);
        }

        $validated = $request->validate([
            'response' => ['required', 'string', 'max:5000'],
            'evidence' => ['nullable', 'array', 'max:5'],
            'evidence.*' => [
                'file',
                'mimes:jpg,jpeg,png,pdf',
                'max:5120',
            ],
        ]);

        $uploadedEvidence = [];

        try {
            if ($request->hasFile('evidence')) {
                $cloudinary = new Cloudinary();

                foreach ($request->file('evidence') as $file) {
                    $uploadResult = $cloudinary->uploadApi()->upload(
                        $file->getRealPath(),
                        [
                            'folder' => 'pathway/a5-evidence',
                            'resource_type' => 'auto',
                        ]
                    );

                    $uploadedEvidence[] = [
                        'url' => $uploadResult['secure_url'],
                        'public_id' => $uploadResult['public_id'],
                        'original_name' => $file->getClientOriginalName(),
                        'resource_type' => $uploadResult['resource_type'] ?? 'image',
                    ];
                }
            }

            DB::transaction(function () use (
                $recipient,
                $validated,
                $uploadedEvidence
            ) {
                // Kunci kasus agar status penutupan tidak berubah
                // selama respons sedang disimpan
                $lockedCase = $recipient->inquiry->unresolvedSessionCase()
                    ->lockForUpdate()
                    ->firstOrFail();

                // Pastikan kasus belum ditutup
                if ($lockedCase->resolved_at !== null) {
                    throw ValidationException::withMessages([
                        'response' => 'Kasus ini telah ditutup.',
                    ]);
                }

                // Kunci data inquiry agar tenggat tidak berubah selama respons disimpan.
                $lockedInquiry = UnresolvedCaseInquiry::whereKey(
                    $recipient->inquiry_id
                )->lockForUpdate()->firstOrFail();

                // Periksa kembali tenggat setelah data dikunci.
                if (
                    $lockedInquiry->deadline_at
                    && now()->gt($lockedInquiry->deadline_at)
                ) {
                    throw ValidationException::withMessages([
                        'response' => 'Batas waktu klarifikasi 48 jam telah berakhir.',
                    ]);
                }

                // Kunci record penerima
                $lockedRecipient = UnresolvedCaseInquiryRecipient::whereKey(
                    $recipient->id
                )->lockForUpdate()->firstOrFail();

                // Periksa ulang status setelah record dikunci
                if ($lockedRecipient->response_status === 'responded') {
                    throw ValidationException::withMessages([
                        'response' => 'Anda telah mengirim respons untuk permintaan ini.',
                    ]);
                }

                $lockedRecipient->update([
                    'response' => $validated['response'],
                    'evidence_paths' => $uploadedEvidence,
                    'response_status' => 'responded',
                    'responded_at' => now(),
                ]);
            });

        } catch (\Throwable $exception) {
            // Hapus upload Cloudinary yang telanjur berhasil
            // apabila proses penyimpanan database gagal
            if (!empty($uploadedEvidence)) {
                try {
                    $cloudinary = new Cloudinary();

                    foreach ($uploadedEvidence as $evidence) {
                        $cloudinary->uploadApi()->destroy(
                            $evidence['public_id'],
                            [
                                'resource_type' => $evidence['resource_type'] ?? 'image',
                            ]
                        );
                    }
                } catch (\Throwable $cleanupException) {
                    // Cleanup failure tidak menggantikan exception utama
                }
            }

            throw $exception;
        }

        return back()->with(
            'success',
            'Respons klarifikasi berhasil dikirim.'
        );
    }
}
