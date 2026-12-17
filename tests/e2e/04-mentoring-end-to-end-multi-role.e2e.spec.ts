import { test, expect } from "@playwright/test";
import { TEST_ACCOUNTS } from "../fixtures/test-accounts";
import { createRolePage, loadSeedState } from "../fixtures/laravel-helper";

test.describe("E2E-04: Siklus Hidup Mentoring Lintas-Role (Mentor Set Jadwal -> Student Booking -> Mentor Konfirmasi)", () => {
    test("Alur end-to-end sesi mentoring penuh antara Mentor dan Student", async ({
        browser,
    }) => {
        const seed = loadSeedState();

        const mentorPage = await createRolePage(
            browser,
            TEST_ACCOUNTS.mentor.storageFile,
        );

        const studentPage = await createRolePage(
            browser,
            TEST_ACCOUNTS.student.storageFile,
        );

        // 1. Mentor membuka dashboard
        await mentorPage.goto("/mentor/dashboard");
        await expect(mentorPage).toHaveURL(/\/mentor\/dashboard/);

        // 2. Student membuka halaman booking mentor
        await studentPage.goto(`/mentors/${seed.mentor_user_id}/booking`);

        // 3. Memilih slot mentoring berbayar
        const availableSlot = studentPage
            .getByRole("button", {
                name: /Tersedia Rp 50\.000 \/ jam Pilih slot/i,
            })
            .first();

        await expect(availableSlot).toBeVisible();
        await availableSlot.click();

        // 4. Melanjutkan ke halaman konfirmasi
        const continueBtn = studentPage.getByRole("button", {
            name: /Lanjut ke Konfirmasi/i,
        });

        await expect(continueBtn).toBeEnabled();
        await continueBtn.click();

        await expect(studentPage).toHaveURL(/\/booking\/confirm/);

        // 5. Mengisi catatan untuk mentor
        await studentPage
            .locator('textarea[name="notes_from_student"]')
            .fill("Ingin review arsitektur aplikasi Laravel & Inertia.");

        // 6. Mengunggah bukti transfer DP (50%)
        // Menggunakan gambar PNG dummy untuk kebutuhan pengujian.
        await studentPage
            .locator('input[name="payment_dp_proof"]')
            .setInputFiles({
                name: "bukti-transfer-qa.png",
                mimeType: "image/png",
                buffer: Buffer.from(
                    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/WioAAAAASUVORK5CYII=",
                    "base64",
                ),
            });

        // 7. Menyetujui ketentuan mentoring
        const agreementCheckbox = studentPage.getByRole("checkbox");

        await agreementCheckbox.check();
        await expect(agreementCheckbox).toBeChecked();

        // 8. Mengajukan booking
        const submitBookingBtn = studentPage.getByRole("button", {
            name: /Ajukan Booking/i,
        });

        await expect(submitBookingBtn).toBeEnabled();
        await submitBookingBtn.click();

        // 9. Memastikan pengajuan booking berhasil
        await expect(studentPage).toHaveURL(/\/bookings/);

        // 10. Mentor memeriksa pengajuan booking
        await mentorPage.reload();

        const detailRequestLink = mentorPage
            .locator('a[href*="/mentor/booking/"]')
            .first();

        await expect(detailRequestLink).toBeVisible();
        await detailRequestLink.click();

        // 11. Mentor menerima pengajuan
        const acceptBtn = mentorPage
            .getByRole("button", { name: /terima/i })
            .first();

        await expect(acceptBtn).toBeVisible();
        await acceptBtn.click();

        // 12. Mengonfirmasi penerimaan booking jika muncul
        const confirmAcceptBtn = mentorPage.getByRole("button", {
            name: /ya, terima|konfirmasi/i,
        });

        if (await confirmAcceptBtn.isVisible()) {
            await confirmAcceptBtn.click();
        }

        // 13. Memastikan mentor kembali ke dashboard
        await expect(mentorPage).toHaveURL(/\/mentor\/dashboard/);

        await mentorPage.close();
        await studentPage.close();
    });

    test("Student mengajukan perubahan jadwal mentoring", async ({
        browser,
    }) => {
        const seed = loadSeedState();
        const studentPage = await createRolePage(
            browser,
            TEST_ACCOUNTS.student.storageFile,
        );

        // Membuat sesi mentoring yang sudah dikonfirmasi
        const scenarioResponse = await studentPage.request.post(
            "/_testing/scenario",
            {
                data: {
                    scenario: "confirmed_session_reschedule",
                    student_id: seed.student_id,
                    mentor_id: seed.mentor_user_id,
                },
            },
        );

        expect(scenarioResponse.ok()).toBeTruthy();

        const scenario = await scenarioResponse.json();
        const sessionId = scenario.session_id;

        // Membuka halaman reschedule
        await studentPage.goto(`/bookings/${sessionId}/reschedule`);

        await expect(
            studentPage.getByRole("heading", {
                name: /ubah jadwal mentoring/i,
            }),
        ).toBeVisible();

        // Memilih tanggal 3 hari dari sekarang
        const newDate = new Date();
        newDate.setDate(newDate.getDate() + 3);
        const day = String(newDate.getDate());

        await studentPage
            .getByRole("button", {
                name: day,
                exact: true,
            })
            .click();

        // Memilih jadwal pukul 09.00
        await studentPage
            .getByRole("button", {
                name: /09:00 - 10:00 WIB/i,
            })
            .click();

        // Mengisi alasan perubahan jadwal
        await studentPage
            .getByPlaceholder(/tuliskan alasan perubahan jadwal/i)
            .fill("Ada keperluan yang tidak dapat ditinggalkan.");

        // Menyetujui ketentuan perubahan jadwal
        await studentPage.getByRole("checkbox").check();

        // Mengirim pengajuan
        await studentPage
            .getByRole("button", {
                name: /ajukan perubahan jadwal/i,
            })
            .click();

        await expect(studentPage).toHaveURL(/\/bookings/);

        await studentPage.close();
    });
});
