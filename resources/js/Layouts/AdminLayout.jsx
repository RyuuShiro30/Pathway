import React, { useState, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import AdminSidebar from '@/Components/AdminSidebar';

export default function AdminLayout({ children }) {
    const { url, props } = usePage();
    const disputedNoShowCount = props?.disputed_no_show_count ?? props?.counts?.disanggah ?? 0;

    const [mobileOpen, setMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);

    // Otomatis tutup drawer saat berpindah halaman
    useEffect(() => {
        setMobileOpen(false);
    }, [url]);

    return (
        <div className="min-h-dvh flex flex-col lg:flex-row bg-slate-50 font-sans">
            {/* Header Top Bar (Muncul otomatis saat layar sempit / zoom tinggi < 1024px) */}
            <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between h-14 px-4 bg-white/95 backdrop-blur-sm border-b border-slate-200/80">
                <div className="flex items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => setMobileOpen(true)}
                        aria-label="Buka menu navigasi"
                        className="relative p-2 -ml-2 rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <line x1="3" y1="12" x2="21" y2="12" />
                            <line x1="3" y1="18" x2="21" y2="18" />
                        </svg>
                        {disputedNoShowCount > 0 && (
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
                        )}
                    </button>

                    <Link href="/admin/dashboard" className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#6594B1] to-[#4b7894] text-white flex items-center justify-center font-bold text-sm">
                            P
                        </div>
                        <span className="font-bold text-slate-800 tracking-tight">Pathway</span>
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#6594B1]/12 text-[#6594B1]">
                            Admin
                        </span>
                    </Link>
                </div>
            </header>

            {/* Backdrop Gelap saat Drawer Terbuka */}
            {mobileOpen && (
                <div
                    onClick={() => setMobileOpen(false)}
                    className="lg:hidden fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] transition-opacity"
                />
            )}

            {/* Sidebar (Sticky di desktop, Drawer di layar sempit / zoom tinggi) */}
            <AdminSidebar
                mobileOpen={mobileOpen}
                onCloseMobile={() => setMobileOpen(false)}
                collapsed={collapsed}
                onToggleCollapse={() => setCollapsed((prev) => !prev)}
            />

            {/* Konten Utama (min-w-0 mencegah tabel lebar merusak layout saat zoom) */}
            <div className="flex-1 min-w-0 flex flex-col">
                <main className="flex-1">
                    {children}
                </main>
            </div>
        </div>
    );
}