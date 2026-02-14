import { createClient } from '@/utils/supabase/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default async function AboutPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    return (
        <div className="min-h-screen bg-slate-50 selection:bg-purple-100 flex flex-col relative overflow-hidden font-sans">
            <Navbar user={user} />

            <main className="flex-1 relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 flex flex-col gap-24">

                {/* Hero Section - Split Layout */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="flex flex-col gap-6 animate-fade-in-up">
                        <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full bg-white/60 border border-slate-200/60 backdrop-blur-sm text-slate-600 text-xs font-semibold uppercase tracking-wider shadow-sm">
                            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 animate-pulse"></span>
                            Our Manifesto
                        </div>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.1]">
                            We build for the <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text text-gradient">curious minds.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg">
                            LinkVault isn't just a bookmark manager. It's a second brain for the internet. We help you curate, organize, and rediscover the content that shapes your world.
                        </p>
                    </div>

                    {/* Visual - Floating Cards */}
                    <div className="relative h-[400px] w-full hidden lg:block animate-fade-in-up animation-delay-200">
                        {/* Card 1 */}
                        <div className="absolute top-10 left-10 w-64 p-5 bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 transform -rotate-3 hover:rotate-0 hover:scale-105 transition-all duration-300 z-10">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                </div>
                                <div className="h-2 w-20 bg-slate-100 rounded-full"></div>
                            </div>
                            <div className="space-y-2">
                                <div className="h-2 w-full bg-slate-50 rounded-full"></div>
                                <div className="h-2 w-4/5 bg-slate-50 rounded-full"></div>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="absolute top-32 right-10 w-72 p-6 bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl shadow-purple-500/10 border border-white/50 transform rotate-6 hover:rotate-0 hover:scale-105 transition-all duration-300 z-20">
                            <div className="flex justify-between items-center mb-4">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                                </div>
                            </div>
                            <div className="h-32 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-100/50 flex items-center justify-center text-indigo-200 font-mono text-xs">
                                {`{ "organized": true }`}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Bento Grid Features */}
                <section className="w-full animate-fade-in-up animation-delay-300">
                    <h2 className="text-3xl font-bold text-slate-900 mb-10">Why we built this.</h2>
                    <div className="grid grid-cols-1 md:grid-cols-6 gap-6 grid-rows-2 md:h-[500px]">

                        {/* Large Box */}
                        <div className="md:col-span-4 md:row-span-2 relative overflow-hidden rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-lg hover:border-blue-100 transition-all duration-300 group">
                            {/* Decorative Gradient */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-50/80 to-transparent rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity"></div>

                            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 flex flex-col gap-4 z-10">
                                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 mb-2">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                                </div>
                                <h3 className="text-2xl md:text-3xl font-bold text-slate-900">Digital Clutter kills Creativity.</h3>
                                <p className="text-lg text-slate-500 max-w-md">We believe that a clear digital space leads to a clear mind. LinkVault is designed to be invisible until you need it.</p>
                            </div>

                            {/* Mock UI Elements floating behind */}
                            <div className="absolute top-10 right-10 w-64 opacity-50 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-500">
                                <div className="space-y-3">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="flex items-center gap-3 p-3 bg-white border border-slate-100/50 shadow-sm rounded-lg">
                                            <div className="w-8 h-8 rounded bg-slate-50"></div>
                                            <div className="h-2 w-20 bg-slate-50 rounded"></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Medium Box 1 */}
                        <div className="md:col-span-2 bg-gradient-to-br from-purple-600 to-indigo-700 rounded-3xl p-8 text-white flex flex-col justify-between shadow-lg shadow-purple-900/20 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay"></div>
                            <div className="relative z-10">
                                <div className="opacity-80 mb-2 font-medium tracking-wide text-sm">SPEED FIRST</div>
                                <h3 className="text-2xl font-bold leading-tight">Zero Lag. <br /> Instant Access.</h3>
                            </div>
                            <div className="relative z-10 self-end mt-4 p-3 bg-white/20 backdrop-blur-md rounded-2xl">
                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </div>
                        </div>

                        {/* Medium Box 2 */}
                        <div className="md:col-span-2 bg-white border border-slate-100 rounded-3xl p-8 flex flex-col justify-center gap-4 hover:border-pink-200 hover:shadow-md transition-all group">
                            <div className="w-12 h-12 rounded-2xl bg-pink-50 text-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900">Mobile Native feel.</h3>
                                <p className="text-sm text-slate-500 mt-1">Interactions designed for thumbs, not just cursors.</p>
                            </div>
                        </div>

                    </div>
                </section>

                {/* Simple CTA */}
                <section className="py-20 text-center animate-fade-in-up animation-delay-500">
                    <h2 className="text-gradient text-3xl md:text-4xl font-bold mb-8">Ready to organize your chaos?</h2>
                    <Link href="/dashboard" className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 font-lg rounded-2xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 hover:bg-slate-800 btn-primary shadow-xl shadow-slate-900/20">
                        <span className="mr-2">Get Started for Free</span>
                        <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </section>

            </main>
            <Footer />
        </div>
    );
}
