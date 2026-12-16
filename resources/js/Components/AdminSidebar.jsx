import React from 'react';
import { Link, usePage } from '@inertiajs/react';

const icons = {
    dashboard: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="9" rx="2" />
            <rect x="14" y="3" width="7" height="5" rx="2" />
            <rect x="14" y="12" width="7" height="9" rx="2" />
            <rect x="3" y="16" width="7" height="5" rx="2" />
        </svg>
    ),
    courses: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        </svg>
    ),
    mentors: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
    ),
    sessions: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
    ),
    reminders: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
    ),
    reviews: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
    ),
    journeys: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
    ),
    reports: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
            <line x1="4" y1="22" x2="4" y2="15" />
        </svg>
    ),
    noShow: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
    ),
    forums: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
    ),
    badges: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="6" />
            <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
    ),
    merchandise: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 12 20 22 4 22 4 12" />
            <rect x="2" y="7" width="20" height="5" />
            <line x1="12" y1="22" x2="12" y2="7" />
            <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
            <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
        </svg>
    ),
    orders: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="m7.5 4.27 9 5.15" />
            <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
            <path d="m3.3 7 8.7 5 8.7-5" />
            <path d="M12 22V12" />
        </svg>
    ),
    points: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
        </svg>
    ),
    logout: (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
    ),
};

export default function AdminSidebar({
    mobileOpen = false,
    onCloseMobile = () => {},
    collapsed = false,
    onToggleCollapse = () => {},
}) {
    const { url, props } = usePage();
    const disputedNoShowCount = props?.disputed_no_show_count ?? props?.counts?.disanggah ?? 0;

    const menuGroups = [
        {
            title: 'Utama',
            items: [
                { name: 'Dasbor', path: '/admin/dashboard', icon: icons.dashboard },
            ],
        },
        {
            title: 'Akademik & Mentoring',
            items: [
                { name: 'Kelola Course', path: '/admin/courses', icon: icons.courses },
                { name: 'Kelola Mentor', path: '/admin/mentors', icon: icons.mentors },
                { name: 'Sesi Bimbingan', path: '/admin/sessions', icon: icons.sessions },
                { name: 'Pengingat Pelunasan', path: '/admin/payment-reminders', icon: icons.reminders },
            ],
        },
        {
            title: 'Komunitas & Moderasi',
            items: [
                { name: 'Moderasi Ulasan', path: '/admin/reviews', icon: icons.reviews },
                { name: 'Moderasi Journey', path: '/admin/journeys', icon: icons.journeys },
                { name: 'Laporan Journey', path: '/admin/journey-reports', icon: icons.reports },
                {
                    name: 'Laporan No-Show',
                    path: '/admin/no-show-reports',
                    icon: icons.noShow,
                    badge: disputedNoShowCount,
                },
                { name: 'Forum Diskusi', path: '/admin/forums', icon: icons.forums },
            ],
        },
        {
            title: 'Gamifikasi & Reward',
            items: [
                { name: 'Badge Mentor', path: '/admin/badges', icon: icons.badges },
                { name: 'Merchandise', path: '/admin/merchandises', icon: icons.merchandise },
                {
                    name: 'Pesanan Merchandise',
                    path: '/admin/merchandise-orders',
                    icon: icons.orders,
                },
                { name: 'Bonus Poin', path: '/admin/point-bonuses', icon: icons.points },
            ],
        },
    ];

    return (
        <aside
            className={`fixed lg:sticky top-0 left-0 z-50 lg:z-20 h-dvh shrink-0 bg-white border-r border-slate-200/80 flex flex-col select-none transition-all duration-200 ease-out
                ${mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'}
                ${collapsed ? 'w-64 lg:w-20' : 'w-64'}
            `}
        >
            {/* Header / Brand Logo */}
            <div className="h-14 lg:h-16 shrink-0 flex items-center justify-between px-4 border-b border-slate-100">
                <Link
                    href="/admin/dashboard"
                    className={`flex items-center gap-2.5 overflow-hidden ${collapsed ? 'lg:justify-center lg:w-full' : ''}`}
                >
                    <div className="w-8 h-8 shrink-0 rounded-xl bg-gradient-to-br from-[#6594B1] to-[#4b7894] text-white flex items-center justify-center font-bold text-base shadow-sm shadow-[#6594B1]/25">
                        P
                    </div>
                    <div className={`flex items-center gap-1.5 truncate ${collapsed ? 'lg:hidden' : ''}`}>
                        <span className="text-lg font-bold tracking-tight text-slate-800">
                            Pathway
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-[#6594B1]/12 text-[#6594B1]">
                            Admin
                        </span>
                    </div>
                </Link>

                {/* Tombol Tutup di Drawer Mobile / Zoom Tinggi */}
                <button
                    type="button"
                    onClick={onCloseMobile}
                    aria-label="Tutup menu"
                    className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>

                {/* Tombol Collapse di Desktop (>= lg) */}
                <button
                    type="button"
                    onClick={onToggleCollapse}
                    title={collapsed ? 'Perluas sidebar' : 'Perkecil sidebar'}
                    className="hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                >
                    <svg
                        className={`w-4 h-4 transition-transform duration-200 ${collapsed ? 'rotate-180' : ''}`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <polyline points="15 18 9 12 15 6" />
                    </svg>
                </button>
            </div>

            {/* Area Navigasi Scrollable */}
            <nav className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-3 py-4 space-y-5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-200 hover:[&::-webkit-scrollbar-thumb]:bg-slate-300">
                {menuGroups.map((group) => (
                    <div key={group.title}>
                        <p
                            className={`px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 truncate ${
                                collapsed ? 'lg:hidden' : ''
                            }`}
                        >
                            {group.title}
                        </p>
                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const isActive =
                                    url === item.path ||
                                    url.startsWith(`${item.path}/`) ||
                                    url.startsWith(`${item.path}?`);

                                return (
                                    <Link
                                        key={item.path}
                                        href={item.path}
                                        title={collapsed ? item.name : undefined}
                                        className={`group relative flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150
                                            ${collapsed ? 'lg:justify-center lg:px-2' : ''}
                                            ${
                                                isActive
                                                    ? 'bg-[#6594B1] text-white shadow-sm shadow-[#6594B1]/30'
                                                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                                            }
                                        `}
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <span
                                                className={`shrink-0 transition-colors ${
                                                    isActive
                                                        ? 'text-white'
                                                        : 'text-slate-400 group-hover:text-[#6594B1]'
                                                }`}
                                            >
                                                {item.icon}
                                            </span>
                                            <span className={`truncate ${collapsed ? 'lg:hidden' : ''}`}>
                                                {item.name}
                                            </span>
                                        </div>

                                        {item.badge !== undefined && item.badge > 0 && (
                                            <span
                                                className={`shrink-0 inline-flex items-center justify-center font-bold tabular-nums rounded-full transition-colors
                                                    ${
                                                        collapsed
                                                            ? 'lg:absolute lg:top-1.5 lg:right-1.5 lg:w-2 lg:h-2 lg:p-0 lg:text-[0px] ml-2 min-w-[20px] h-5 px-1.5 text-[11px]'
                                                            : 'ml-2 min-w-[20px] h-5 px-1.5 text-[11px]'
                                                    }
                                                    ${
                                                        isActive
                                                            ? 'bg-white text-[#6594B1]'
                                                            : 'bg-rose-500 text-white'
                                                    }
                                                `}
                                            >
                                                {item.badge}
                                            </span>
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            {/* Footer Logout */}
            <div className="shrink-0 p-3 border-t border-slate-100 bg-slate-50/60">
                <Link
                    href="/logout"
                    method="post"
                    as="button"
                    title={collapsed ? 'Keluar Admin' : undefined}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:text-rose-600 hover:bg-rose-50/90 transition-all duration-150 cursor-pointer ${
                        collapsed ? 'lg:justify-center lg:px-2' : ''
                    }`}
                >
                    <span className="shrink-0">{icons.logout}</span>
                    <span className={collapsed ? 'lg:hidden' : ''}>Keluar Admin</span>
                </Link>
            </div>
        </aside>
    );
}