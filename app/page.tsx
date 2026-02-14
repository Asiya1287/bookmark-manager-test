import AuthButton from '@/components/AuthButton';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { createClient } from '@/utils/supabase/server';

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="flex min-h-screen flex-col items-center relative overflow-hidden bg-white selection:bg-blue-100">

      {/* Background Shapes/Gradients - Softer for Light Mode */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[20%] w-[35rem] h-[35rem] bg-blue-200/50 rounded-full mix-blend-multiply filter blur-[80px] animate-pulse"></div>
        <div className="absolute top-[20%] right-[10%] w-[30rem] h-[30rem] bg-purple-200/50 rounded-full mix-blend-multiply filter blur-[80px] animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-pink-200/50 rounded-full mix-blend-multiply filter blur-[80px] animate-pulse animation-delay-4000"></div>
      </div>

      <Navbar user={user} />

      <main className="relative z-10 w-full max-w-7xl px-8 pt-10 pb-20 flex flex-col items-center text-center">

        {/* Hero Title */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 animate-fade-in-up animation-delay-100 text-slate-900 max-w-4xl leading-tight">
          Organize your web, <br />
          <span className="text-gradient">unleash your mind.</span>
        </h1>

        {/* Hero Description */}
        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-12 animate-fade-in-up animation-delay-200 leading-relaxed">
          The next-generation bookmark manager. AI-powered tagging, beautiful previews, and a workspace that feels like magic.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-300 w-full mb-20">
          {user ?
            <p className='text-gradient text-2xl font-bold'>Welcome, {user.user_metadata?.full_name || 'User'}!</p> :
            <AuthButton className="!px-8 !py-4 !rounded-xl !text-lg !font-bold btn-primary !border-0" />}
        </div>

        {/* Hero Image / Dashboard Mockup - Adjusted for Light Mode */}
        <div className="relative w-full max-w-5xl mx-auto animate-fade-in-up animation-delay-500 perspective-1000">
          {/* Glow behind dashboard */}
          <div className="absolute inset-0 bg-blue-500/10 blur-[80px] rounded-full z-0 transform scale-90"></div>

          <div className="relative z-10 glass-panel rounded-2xl overflow-hidden border border-white/50 shadow-2xl shadow-blue-900/10 transform rotate-x-12 transition-transform duration-700 hover:scale-[1.01] bg-white/40">
            {/* Window Controls */}
            <div className="h-10 bg-white/60 border-b border-white/50 flex items-center px-4 gap-2 backdrop-blur-md">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
              <div className="ml-4 h-6 w-96 bg-slate-100/50 rounded-md border border-slate-200/50 hidden sm:block"></div>
            </div>
            {/* Mock Content */}
            <div className="p-6 bg-slate-50/80 grid grid-cols-4 gap-6 min-h-[400px]">
              {/* Sidebar */}
              <div className="col-span-1 hidden md:flex flex-col gap-4">
                <div className="h-8 w-3/4 bg-white rounded-md shadow-sm"></div>
                <div className="space-y-2 mt-4">
                  <div className="h-4 w-full bg-white/50 rounded"></div>
                  <div className="h-4 w-5/6 bg-white/50 rounded"></div>
                  <div className="h-4 w-4/6 bg-white/50 rounded"></div>
                </div>
              </div>
              {/* Grid */}
              <div className="col-span-4 md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-32 rounded-xl bg-white border border-slate-100 p-4 hover:border-blue-300 hover:shadow-md transition-all group cursor-pointer shadow-sm">
                    <div className="h-8 w-8 rounded-lg bg-blue-50 mb-3 group-hover:bg-blue-100 transition-colors text-blue-500 flex items-center justify-center">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
                    </div>
                    <div className="h-4 w-3/4 bg-slate-100 rounded mb-2"></div>
                    <div className="h-3 w-1/2 bg-slate-50 rounded"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}

