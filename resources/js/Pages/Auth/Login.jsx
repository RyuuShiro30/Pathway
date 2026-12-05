import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import { Head, Link, useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';

const GMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i;

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const [showPassword, setShowPassword] = useState(false);
    const [clientErrors, setClientErrors] = useState({
        email: '',
        password: '',
    });
    const [touched, setTouched] = useState({
        email: false,
        password: false,
    });

    const emailInputRef = useRef(null);
    const passwordInputRef = useRef(null);

    const validateEmail = (value) => {
        const trimmed = value.trim();
        if (!trimmed) {
            return 'Alamat email wajib diisi.';
        }
        if (!GMAIL_REGEX.test(trimmed)) {
            return 'Format email tidak valid. Wajib menggunakan alamat @gmail.com (contoh: nama@gmail.com).';
        }
        return '';
    };

    const validatePassword = (value) => {
        if (!value) {
            return 'Kata sandi wajib diisi.';
        }
        return '';
    };

    const handleEmailChange = (e) => {
        const val = e.target.value;
        setData('email', val);
        if (errors.email) clearErrors('email');
        if (touched.email) {
            setClientErrors((prev) => ({ ...prev, email: validateEmail(val) }));
        }
    };

    const handleEmailBlur = () => {
        setTouched((prev) => ({ ...prev, email: true }));
        setClientErrors((prev) => ({ ...prev, email: validateEmail(data.email) }));
    };

    const handlePasswordChange = (e) => {
        const val = e.target.value;
        setData('password', val);
        if (errors.password) clearErrors('password');
        if (touched.password) {
            setClientErrors((prev) => ({ ...prev, password: validatePassword(val) }));
        }
    };

    const handlePasswordBlur = () => {
        setTouched((prev) => ({ ...prev, password: true }));
        setClientErrors((prev) => ({ ...prev, password: validatePassword(data.password) }));
    };

    const submit = (e) => {
        e.preventDefault();

        const emailErr = validateEmail(data.email);
        const passwordErr = validatePassword(data.password);

        setTouched({ email: true, password: true });
        setClientErrors({ email: emailErr, password: passwordErr });

        if (emailErr) {
            emailInputRef.current?.focus();
            return;
        }

        if (passwordErr) {
            passwordInputRef.current?.focus();
            return;
        }

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    const emailErrorMessage = clientErrors.email || errors.email;
    const passwordErrorMessage = clientErrors.password || errors.password;
    const isGmailValid = data.email.trim().length > 0 && GMAIL_REGEX.test(data.email.trim());

    // Pesan gagal autentikasi dari server (misal: email & password tidak sesuai)
    const serverAuthError =
        errors.email && !clientErrors.email
            ? errors.email.toLowerCase().includes('credentials') ||
              errors.email.toLowerCase().includes('match') ||
              errors.email.toLowerCase().includes('sesuai')
                ? 'Login gagal! Email atau kata sandi yang Anda masukkan tidak sesuai.'
                : errors.email
            : errors.password && !clientErrors.password
              ? errors.password
              : '';

    return (
        <div
            className="min-h-screen flex bg-[#F8FAFC] text-slate-900 selection:bg-[#6594B1]/20 selection:text-[#395D74]"
            style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
        >
            <Head title="Masuk - Pathway">
                <link rel="icon" type="image/png" href="/images/pathwayIcon.png" />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap"
                    rel="stylesheet"
                />
            </Head>

            {/* Nonaktifkan ikon mata bawaan browser (Edge/IE) agar tombol custom tidak hilang atau bertumpuk */}
            <style>{`
                .font-heading {
                    font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
                }
                input::-ms-reveal,
                input::-ms-clear {
                    display: none;
                }
                .bg-login-grid {
                    background-image: radial-gradient(rgba(255, 255, 255, 0.16) 1px, transparent 1px);
                    background-size: 24px 24px;
                }
            `}</style>

            {/* ================= SISI KIRI: BRANDING MODERN ================= */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#6594B1] via-[#4E7B97] to-[#365970] flex-col justify-between p-12 xl:p-16 relative overflow-hidden">
                <div className="bg-login-grid absolute inset-0 pointer-events-none" />
                <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-white/15 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 -right-24 h-[460px] w-[460px] rounded-full bg-[#91D06C]/20 blur-3xl" />

                <div className="relative z-10">
                    <Link href="/" className="group inline-flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/95 p-2 shadow-lg shadow-slate-900/15 transition-transform duration-300 group-hover:scale-105">
                            <img src="/images/pathwayIcon.png" alt="Pathway Logo" className="h-full w-full object-contain" />
                        </div>
                        <span className="font-heading text-2xl font-extrabold tracking-tight text-white">
                            Pathway
                        </span>
                    </Link>
                </div>

                <div className="relative z-10 my-auto max-w-lg">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs mb-6">
                        <span className="h-2 w-2 rounded-full bg-[#91D06C]" />
                        Course Roadmap &amp; Peer Mentoring
                    </div>

                    <h1 className="font-heading text-4xl xl:text-[2.75rem] font-extrabold text-white mb-5 leading-[1.18]">
                        Lanjutkan <br /> Perjalanan Belajarmu.
                    </h1>
                    <p className="text-blue-50/90 text-base xl:text-lg leading-relaxed">
                        Masuk menggunakan akun <span className="font-semibold text-white">@gmail.com</span> untuk
                        melanjutkan modul terstruktur, memantau jadwal mentoring Discord, dan berdiskusi dengan komunitas.
                    </p>

                    <div className="mt-8 grid grid-cols-2 gap-3.5">
                        <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
                            <p className="font-heading text-sm font-bold text-white">Roadmap Terukur</p>
                            <p className="mt-1 text-xs text-blue-100/85">Progres modul tersimpan otomatis di akunmu.</p>
                        </div>
                        <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs">
                            <p className="font-heading text-sm font-bold text-white">Mentoring 1-on-1</p>
                            <p className="mt-1 text-xs text-blue-100/85">Sesi bimbingan langsung dengan mentor pilihan.</p>
                        </div>
                    </div>
                </div>

                <div className="relative z-10 flex items-center justify-between text-blue-100/80 text-xs">
                    <span>&copy; 2026 Pathway. All rights reserved.</span>
                    <Link href="/" className="font-medium text-white hover:underline">
                        Kembali ke Beranda
                    </Link>
                </div>
            </div>

            {/* ================= SISI KANAN: FORM LOGIN ================= */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-10 md:p-14">
                <div className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-7 sm:p-9 shadow-xl shadow-slate-200/50">
                    {/* Logo Mobile */}
                    <div className="lg:hidden flex items-center justify-between mb-7">
                        <Link href="/" className="flex items-center gap-2.5">
                            <img src="/images/pathwayIcon.png" alt="Pathway Logo" className="h-9 w-auto" />
                            <span className="font-heading text-xl font-extrabold text-[#6594B1]">Pathway</span>
                        </Link>
                        <Link href="/" className="text-xs font-semibold text-slate-500 hover:text-[#6594B1]">
                            ← Beranda
                        </Link>
                    </div>

                    <div>
                        <h2 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                            Selamat Datang
                        </h2>
                        <p className="mt-1.5 text-sm text-slate-500">
                            Masukkan akun <span className="font-semibold text-slate-700">@gmail.com</span> dan kata sandi Anda.
                        </p>
                    </div>

                    {/* Status Reset Password / Session */}
                    {status && (
                        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs sm:text-sm font-medium text-emerald-700">
                            <svg className="h-5 w-5 shrink-0 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{status}</span>
                        </div>
                    )}

                    {/* Banner Peringatan Jika Login Gagal (Email / Password Tidak Sesuai) */}
                    {serverAuthError && (
                        <div
                            role="alert"
                            className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50/90 p-3.5 text-xs sm:text-sm font-medium text-red-700"
                        >
                            <svg className="h-5 w-5 shrink-0 text-red-600 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{serverAuthError}</span>
                        </div>
                    )}

                    <form onSubmit={submit} noValidate className="mt-6 space-y-5">
                        {/* INPUT EMAIL (@gmail.com ONLY) */}
                        <div>
                            <div className="flex items-center justify-between">
                                <InputLabel htmlFor="email" value="Email Gmail" className="text-slate-700 font-semibold" />
                                <span
                                    className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                                        isGmailValid
                                            ? 'bg-[#EAF5E1] text-[#5C6F2B]'
                                            : 'bg-slate-100 text-slate-500'
                                    }`}
                                >
                                    {isGmailValid ? '✓ @gmail.com valid' : 'Wajib @gmail.com'}
                                </span>
                            </div>

                            <div className="relative mt-1.5">
                                <input
                                    id="email"
                                    ref={emailInputRef}
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    autoComplete="username"
                                    autoFocus
                                    placeholder="nama@gmail.com"
                                    onChange={handleEmailChange}
                                    onBlur={handleEmailBlur}
                                    className={`block w-full rounded-xl border bg-slate-50/60 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                                        emailErrorMessage
                                            ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                                            : 'border-slate-200 focus:border-[#6594B1] focus:ring-[#6594B1]/20'
                                    }`}
                                />
                            </div>
                            <InputError message={emailErrorMessage} className="mt-1.5 text-xs" />
                        </div>

                        {/* INPUT PASSWORD DENGAN TOMBOL MATA STABIL */}
                        <div>
                            <div className="flex items-center justify-between">
                                <InputLabel htmlFor="password" value="Kata Sandi" className="text-slate-700 font-semibold" />
                                {canResetPassword && (
                                    <Link
                                        href={route('password.request')}
                                        className="text-xs font-semibold text-[#6594B1] transition-colors hover:text-[#4E7B97] hover:underline"
                                    >
                                        Lupa password?
                                    </Link>
                                )}
                            </div>

                            <div className="relative mt-1.5">
                                <input
                                    id="password"
                                    ref={passwordInputRef}
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={data.password}
                                    autoComplete="current-password"
                                    placeholder="Masukkan kata sandi"
                                    onChange={handlePasswordChange}
                                    onBlur={handlePasswordBlur}
                                    className={`block w-full rounded-xl border bg-slate-50/60 py-3 pl-4 pr-12 text-sm text-slate-900 placeholder:text-slate-400 transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                                        passwordErrorMessage
                                            ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
                                            : 'border-slate-200 focus:border-[#6594B1] focus:ring-[#6594B1]/20'
                                    }`}
                                />

                                {/* Tombol Mata Permanen: tidak pernah hilang saat blur maupun fokus ulang */}
                                <button
                                    type="button"
                                    onMouseDown={(e) => e.preventDefault()}
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                                    title={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                                    className="absolute inset-y-0 right-0 z-10 flex cursor-pointer items-center pr-3.5 text-slate-400 transition-colors hover:text-[#6594B1] focus:text-[#6594B1] focus:outline-none"
                                >
                                    {showPassword ? (
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                                            />
                                        </svg>
                                    ) : (
                                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                                            />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                            />
                                        </svg>
                                    )}
                                </button>
                            </div>
                            <InputError message={passwordErrorMessage} className="mt-1.5 text-xs" />
                        </div>

                        {/* INGAT SAYA */}
                        <div className="flex items-center justify-between pt-0.5">
                            <label className="inline-flex cursor-pointer items-center">
                                <Checkbox
                                    name="remember"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', e.target.checked)}
                                    className="rounded border-slate-300 text-[#6594B1] focus:ring-[#6594B1]"
                                />
                                <span className="ms-2 text-xs sm:text-sm text-slate-600">Ingat saya</span>
                            </label>
                        </div>

                        {/* TOMBOL SUBMIT */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#6594B1] px-4 py-3 text-sm font-bold text-white shadow-md shadow-[#6594B1]/25 transition-all hover:-translate-y-0.5 hover:bg-[#527E9A] focus:outline-none focus:ring-2 focus:ring-[#6594B1] focus:ring-offset-2 disabled:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {processing ? (
                                <>
                                    <svg className="h-4 w-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                    </svg>
                                    <span>Memverifikasi...</span>
                                </>
                            ) : (
                                'Masuk ke Pathway'
                            )}
                        </button>
                    </form>

                    {/* PEMBATAS & LOGIN GOOGLE */}
                    <div className="mt-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-200" />
                            </div>
                            <div className="relative flex justify-center text-xs">
                                <span className="bg-white px-3 font-medium text-slate-400">Atau lanjutkan dengan</span>
                            </div>
                        </div>

                        <div className="mt-5">
                            <a
                                href={route('google.login')}
                                className="w-full flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-2xs transition-all hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#6594B1] focus:ring-offset-2"
                            >
                                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="h-5 w-5" />
                                Masuk dengan Google
                            </a>
                        </div>
                    </div>

                    <div className="mt-7 border-t border-slate-100 pt-5 text-center text-xs sm:text-sm text-slate-600">
                        Belum punya akun?{' '}
                        <Link href={route('register')} className="font-bold text-[#6594B1] hover:text-[#4E7B97] hover:underline">
                            Daftar sekarang
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}