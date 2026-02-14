import { createClient } from '@/utils/supabase/server'
import Navbar from '@/components/Navbar'
import { redirect } from 'next/navigation'
import DashboardClient from './DashboardClient'

export default async function Dashboard() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/')
    }

    const { data: folders } = await supabase
        .from('folders')
        .select('*')
        .eq('user_id', user.id)
        .eq('is_deleted', false)
        .order('created_at', { ascending: true })

    const { data: bookmarks } = await supabase
        .from('bookmarks')
        .select('*')
        .eq('user_id', user.id)
        .eq('is_deleted', false)
        .order('created_at', { ascending: false })

    return (
        <div className="min-h-screen bg-slate-50 relative overflow-hidden">
            {/* Background Shapes (Light Mode) */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[20%] w-[35rem] h-[35rem] bg-blue-200/40 rounded-full mix-blend-multiply filter blur-[80px]"></div>
                <div className="absolute top-[20%] right-[10%] w-[30rem] h-[30rem] bg-purple-200/40 rounded-full mix-blend-multiply filter blur-[80px]"></div>
            </div>

            <Navbar
                user={user}
                className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-200 !py-4 !max-w-none"
            />

            <main className="relative z-10 max-w-[90rem] mx-auto px-0 md:px-4 py-0 md:py-6 h-[calc(100vh-5rem)]">
                <DashboardClient
                    initialFolders={folders || []}
                    initialBookmarks={bookmarks || []}
                    user={user}
                />
            </main>
        </div>
    )
}
