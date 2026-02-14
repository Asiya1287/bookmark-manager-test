'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AuthButton from '@/components/AuthButton';

export default function Navbar({ user, className = "" }: { user?: any, className?: string }) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <nav className={`relative z-50 w-full max-w-7xl mx-auto px-4 md:px-8 py-6 flex justify-between items-center animate-fade-in-down ${className}`}>
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg outline bg-gradient-to-br from-black to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                </div>
                <span className="font-bold text-xl tracking-tight text-slate-800">LinkVault</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
                <Link
                    href="/"
                    className={`transition-colors ${isActive('/') ? 'text-purple-600 font-semibold' : 'hover:text-purple-600'}`}
                >
                    Home
                </Link>
                <Link
                    href="/features"
                    className={`transition-colors ${isActive('/features') ? 'text-purple-600 font-semibold' : 'hover:text-purple-600'}`}
                >
                    Features
                </Link>
                <Link
                    href="/about"
                    className={`transition-colors ${isActive('/about') ? 'text-purple-600 font-semibold' : 'hover:text-purple-600'}`}
                >
                    About
                </Link>
                {user && (
                    <Link
                        href="/dashboard"
                        className={`px-4 py-2 rounded-full font-semibold transition-colors ${isActive('/dashboard')
                            ? 'bg-blue-100 text-purple-700'
                            : 'bg-blue-50 text-purple-600 hover:bg-blue-100'
                            }`}
                    >
                        Dashboard
                    </Link>
                )}
            </div>

            <div className="flex items-center gap-3">
                <AuthButton user={user} className="!px-4 md:!px-5 !py-2 !rounded-full !bg-white/80 !text-slate-700 !text-sm !shadow-sm hover:!bg-slate-50 border-slate-200" />

                {/* Mobile Hamburger Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                >
                    {isMobileMenuOpen ? (
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 mx-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-xl md:hidden flex flex-col gap-4 animate-in slide-in-from-top-2">
                    <Link
                        href="/"
                        className={`font-medium p-2 rounded-lg transition-colors ${isActive('/') ? 'text-purple-600 bg-blue-50' : 'text-slate-600 hover:text-purple-600 hover:bg-slate-50'
                            }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Home
                    </Link>
                    <Link
                        href="/features"
                        className={`font-medium p-2 rounded-lg transition-colors ${isActive('/features') ? 'text-purple-600 bg-blue-50' : 'text-slate-600 hover:text-purple-600 hover:bg-slate-50'
                            }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        Features
                    </Link>
                    <Link
                        href="/about"
                        className={`font-medium p-2 rounded-lg transition-colors ${isActive('/about') ? 'text-purple-600 bg-blue-50' : 'text-slate-600 hover:text-purple-600 hover:bg-slate-50'
                            }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        About
                    </Link>
                    {user && (
                        <Link
                            href="/dashboard"
                            className={`font-semibold p-2 rounded-lg transition-colors text-center ${isActive('/dashboard') ? 'bg-blue-100 text-purple-700' : 'bg-blue-50 text-purple-600 hover:bg-blue-100'
                                }`}
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            Dashboard
                        </Link>
                    )}
                </div>
            )}
        </nav>
    );
}
