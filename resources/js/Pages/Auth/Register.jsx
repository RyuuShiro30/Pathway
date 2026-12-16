import React, { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();

        post('/register', {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    const inputClass =
        'w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-[#6594B1] focus:bg-white focus:ring-2 focus:ring-[#6594B1]/20';

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 antialiased flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
            <Head title="Daftar Akun - Pathway" />

            <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm grid grid-cols-1 lg:grid-cols-12">
                {/* Panel Kiri: Branding & Value Proposition Pathway */}
                <div className="relative hidden lg:flex lg:col-span-5 flex-col justify-between bg-gradient-to-br from-[#6594B1] via-[#537F9B] to-[#3E647D] p-10 text-white">
                    <div>
                        <Link href="/" className="inline-flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg font-extrabold text-[#6594B1] shadow-xs">
                                P
                            </div>
                            <span className="text-xl font-extrabold tracking-tight">
                                Pathway
                            </span>
                        </Link>

                        <div className="mt-10">
                            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide backdrop-blur-xs">
                                Mulai Perjalanan Belajarmu
                            </span>
                            <h2 className="mt-4 text-2xl font-extrabold leading-snug">
                                Bangun Skill IT Terarah Bersama Senior Mentor
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-white/85">
                                Akses roadmap pembelajaran terstruktur, pantau progres modul secara real-time, dan jadwalkan sesi mentoring 1-on-1.
                            </p>
                        </div>

                        <ul className="mt-8 space-y-3.5 text-sm text-white/90">
                            <li className="flex items-start gap-2.5">
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#91D06C] text-xs font-bold text-slate-900">
                                    ✓
                                </span>
                                <span>Roadmap belajar dari dasar hingga mahir</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#91D06C] text-xs font-bold text-slate-900">
                                    ✓
                                </span>
                                <span>Diskusi langsung 1-on-1 dengan mentor pilihan</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#91D06C] text-xs font-bold text-slate-900">
                                    ✓
                                </span>
                                <span>Pelacakan progres kelas & riwayat bimbingan</span>
                            </li>
                        </ul>
                    </div>

                    <p className="text-xs text-white/70">
                        © {new Date().getFullYear()} Pathway. Platform Belajar & Mentoring IT.
                    </p>
                </div>

                {/* Panel Kanan: Form Registrasi */}
                <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12">
                    {/* Logo Mobile/Tablet */}
                    <div className="mb-6 flex items-center justify-between lg:hidden">
                        <Link href="/" className="inline-flex items-center gap-2.5">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6594B1] text-base font-extrabold text-white">
                                P
                            </div>
                            <span className="text-lg font-extrabold tracking-tight text-slate-900">
                                Pathway
                            </span>
                        </Link>
                    </div>

                    <div>
                        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                            Buat Akun Baru
                        </h1>
                        <p className="mt-1.5 text-sm text-slate-500">
                            Lengkapi data di bawah ini untuk mulai belajar di Pathway.
                        </p>
                    </div>

                    {/* Opsi Daftar Cepat via Google */}
                    <div className="mt-6">
                        <a
                            href="/auth/google"
                            className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-2xs transition hover:border-slate-300 hover:bg-slate-50"
                        >
                            <svg className="h-4 w-4" viewBox="0 0 24 24">
                                <path
                                    fill="#4285F4"
                                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                                />
                                <path
                                    fill="#34A853"
                                    d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.02v3.14C3.05 21.2 7.24 24 12 24Z"
                                />
                                <path
                                    fill="#FBBC05"
                                    d="M5.03 14.04c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.18H1.02C.37 7.47 0 8.93 0 10.48s.37 3.01 1.02 4.3l4.01-3.14Z"
                                />
                                <path
                                    fill="#EA4335"
                                    d="M12 4.75c1.79 0 3.4.62 4.67 1.82l3.5-3.5C18.07 1.19 15.3 0 12 0 7.24 0 3.05 2.8 1.02 6.82l4.01 3.14c.98-2.94 3.73-5.21 6.97-5.21Z"
                                />
                            </svg>
                            <span>Daftar dengan Google</span>
                        </a>

                        <div className="relative my-6 flex items-center">
                            <div className="grow border-t border-slate-200" />
                            <span className="mx-3 shrink text-xs font-medium text-slate-400">
                                atau daftar dengan email
                            </span>
                            <div className="grow border-t border-slate-200" />
                        </div>
                    </div>

                    <form onSubmit={submit} className="space-y-4">
                        {/* Nama Lengkap */}
                        <div>
                            <label
                                htmlFor="name"
                                className="mb-1.5 block text-sm font-semibold text-slate-700"
                            >
                                Nama Lengkap
                            </label>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                value={data.name}
                                autoComplete="name"
                                autoFocus
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Contoh: Muhammad Annora"
                                className={inputClass}
                                required
                            />
                            {errors.name && (
                                <p className="mt-1.5 text-xs font-medium text-rose-600">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-1.5 block text-sm font-semibold text-slate-700"
                            >
                                Alamat Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                autoComplete="username"
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="nama@email.com"
                                className={inputClass}
                                required
                            />
                            {errors.email && (
                                <p className="mt-1.5 text-xs font-medium text-rose-600">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="mb-1.5 block text-sm font-semibold text-slate-700"
                            >
                                Kata Sandi
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    name="password"
                                    value={data.password}
                                    autoComplete="new-password"
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="Minimal 8 karakter"
                                    className={`${inputClass} pr-11`}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    className="absolute inset-y-0 right-0 flex items-center px-3.5 text-xs font-semibold text-slate-400 hover:text-slate-600"
                                >
                                    {showPassword ? 'Sembunyi' : 'Lihat'}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="mt-1.5 text-xs font-medium text-rose-600">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* Konfirmasi Password */}
                        <div>
                            <label
                                htmlFor="password_confirmation"
                                className="mb-1.5 block text-sm font-semibold text-slate-700"
                            >
                                Konfirmasi Kata Sandi
                            </label>
                            <div className="relative">
                                <input
                                    id="password_confirmation"
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    name="password_confirmation"
                                    value={data.password_confirmation}
                                    autoComplete="new-password"
                                    onChange={(e) =>
                                        setData('password_confirmation', e.target.value)
                                    }
                                    placeholder="Ulangi kata sandi"
                                    className={`${inputClass} pr-11`}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword((prev) => !prev)
                                    }
                                    className="absolute inset-y-0 right-0 flex items-center px-3.5 text-xs font-semibold text-slate-400 hover:text-slate-600"
                                >
                                    {showConfirmPassword ? 'Sembunyi' : 'Lihat'}
                                </button>
                            </div>
                            {errors.password_confirmation && (
                                <p className="mt-1.5 text-xs font-medium text-rose-600">
                                    {errors.password_confirmation}
                                </p>
                            )}
                        </div>

                        {/* Tombol Submit */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full rounded-xl bg-[#6594B1] px-5 py-3 text-sm font-bold text-white shadow-sm shadow-[#6594B1]/25 transition hover:bg-[#527E9A] disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                            >
                                {processing ? 'Mendaftarkan Akun...' : 'Daftar Sekarang'}
                            </button>
                        </div>
                    </form>

                    {/* Link ke Halaman Login */}
                    <p className="mt-6 text-center text-sm text-slate-500">
                        Sudah punya akun?{' '}
                        <Link
                            href="/login"
                            className="font-semibold text-[#6594B1] hover:underline"
                        >
                            Masuk di sini
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}