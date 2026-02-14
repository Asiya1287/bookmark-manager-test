import { createClient } from '@/utils/supabase/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default async function FeaturesPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    return (
        <div className="min-h-screen bg-slate-50 selection:bg-purple-100 flex flex-col relative overflow-hidden font-sans">
            <Navbar user={user} />

            <main className="flex-1 relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 flex flex-col gap-24">

                {/* Hero Section */}
                <section className="text-center max-w-4xl mx-auto animate-fade-in-up">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 border border-slate-200/60 backdrop-blur-sm text-slate-600 text-xs font-semibold uppercase tracking-wider shadow-sm mb-6">
                        <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                        Power Features
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                        Everything you need to <br />
                        <span className="text-transparent bg-clip-text text-gradient">master your digital life.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto mb-10">
                        LinkVault combines powerful organization tools with beautiful design. It's built for speed, privacy, and focus.
                    </p>
                </section>

                {/* Feature Grid - Bento Style */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up animation-delay-200">

                    {/* Feature 1: Main Highlight (Large) */}
                    <div className="md:col-span-2 row-span-2 relative overflow-hidden rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 group min-h-[400px]">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-50/50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                        <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end z-10">
                            <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 mb-6">
                                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                            </div>
                            <h3 className="text-3xl font-bold text-slate-900 mb-2">Structure Your World</h3>
                            <p className="text-lg text-slate-500 max-w-md">Create unlimited nested folders to organize your bookmarks exactly how you want. Keep your workspace pristine with our intuitive management system.</p>
                        </div>

                        {/* Visual: Abstract Folder Structure */}
                        <div className="absolute top-10 right-10 w-72 opacity-60 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-500 hidden md:block">
                            <div className="space-y-3 transform rotate-3">
                                <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm flex items-center gap-4">
                                    <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-500">
                                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" /></svg>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="h-2 w-24 bg-slate-100 rounded"></div>
                                        <div className="h-2 w-16 bg-slate-50 rounded"></div>
                                    </div>
                                </div>
                                <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-md flex items-center gap-4 ml-6">
                                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-500">
                                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" /></svg>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="h-2 w-24 bg-slate-100 rounded"></div>
                                        <div className="h-2 w-16 bg-slate-50 rounded"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Feature 2: Speed (Medium) */}
                    <div className="bg-white border border-slate-100 rounded-3xl p-8 hover:shadow-lg hover:border-purple-200 transition-all duration-300 group">
                        <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Real-time Sync</h3>
                        <p className="text-sm text-slate-500">Your bookmarks stay in sync across all your devices instantly. Add a link on your phone, see it on your desktop immediately.</p>
                    </div>

                    {/* Feature 3: Secure (Medium) */}
                    <div className="bg-white border border-slate-100 rounded-3xl p-8 hover:shadow-lg hover:border-green-200 transition-all duration-300 group">
                        <div className="w-12 h-12 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Safe & Secure</h3>
                        <p className="text-sm text-slate-500">Built with enterprise-grade security using Supabase Auth and RLS. Your data is encrypted and accessible only by you.</p>
                    </div>

                    {/* Feature 4: Theme (Wide) */}
                    <div className="md:col-span-3 bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-slate-900/20 group">
                        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
                        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] pointer-events-none"></div>

                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="max-w-xl">
                                <h3 className="text-2xl md:text-3xl font-bold mb-4">Modern & Beautiful.</h3>
                                <p className="text-slate-300 text-lg">Experience a stunning glassmorphic interface designed for focus. Beautiful gradients, smooth animations, and a clean layout make organizing a joy.</p>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-16 h-16 rounded-2xl bg-slate-800 border-2 border-slate-700 shadow-xl transform -rotate-6 group-hover:rotate-0 transition-transform duration-300"></div>
                                <div className="w-16 h-16 rounded-2xl bg-white border-2 border-white shadow-xl transform rotate-3 group-hover:rotate-0 transition-transform duration-300"></div>
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-xl transform rotate-12 group-hover:rotate-0 transition-transform duration-300"></div>
                            </div>
                        </div>
                    </div>

                </section>

                {/* CTA Section */}
                <section className="py-20 text-center animate-fade-in-up animation-delay-300">
                    <h2 className="text-gradient text-3xl md:text-4xl font-bold text-slate-900 mb-8">Ready to store your bookmarks?</h2>
                    <div className="flex justify-center gap-4">
                        <Link href="/dashboard" className="px-8 py-4 rounded-xl btn-primary font-bold shadow-lg flex items-center gap-2 group">
                            Get Started
                            <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}
