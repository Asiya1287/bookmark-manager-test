'use client'

import { useState, useMemo, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'

type Folder = {
    id: string
    name: string
    parent_id: string | null
    created_at: string
}

type Bookmark = {
    id: string
    title: string
    url: string
    folder_id: string | null
    created_at: string
}

type FolderWithChildren = Folder & {
    children: FolderWithChildren[]
}

type DashboardClientProps = {
    initialFolders: Folder[]
    initialBookmarks: Bookmark[]
    user: any
}

export default function DashboardClient({ initialFolders, initialBookmarks, user }: DashboardClientProps) {

    const [folders, setFolders] = useState<Folder[]>(initialFolders)
    const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks)
    const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null)
    const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set())

    // UI States
    const [isBookmarkModalOpen, setIsBookmarkModalOpen] = useState(false)
    const [isFolderModalOpen, setIsFolderModalOpen] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

    // Form States
    const [newBookmarkTitle, setNewBookmarkTitle] = useState('')
    const [newBookmarkUrl, setNewBookmarkUrl] = useState('')
    const [targetFolderId, setTargetFolderId] = useState<string>('root')
    const [newFolderName, setNewFolderName] = useState('')
    const [parentFolderId, setParentFolderId] = useState<string>('root')
    const [editingBookmark, setEditingBookmark] = useState<Bookmark | null>(null)

    // Context Menu State
    const [contextMenu, setContextMenu] = useState<{ x: number; y: number; folderId: string } | null>(null)

    // IMPORTANT: Use useState to keep the client reference stable across renders
    const [supabase] = useState(() => createClient())
    const router = useRouter()

    // --- Derived State ---

    const currentFolder = useMemo(() =>
        folders.find(f => f.id === selectedFolderId),
        [folders, selectedFolderId])

    const subfolders = useMemo(() =>
        folders.filter(f => f.parent_id === selectedFolderId),
        [folders, selectedFolderId])

    const currentBookmarks = useMemo(() =>
        bookmarks.filter(b => b.folder_id === selectedFolderId),
        [bookmarks, selectedFolderId])

    const breadcrumbs = useMemo(() => {
        const path: Folder[] = []
        let current = currentFolder
        while (current) {
            path.unshift(current)
            current = folders.find(f => f.id === current?.parent_id)
        }
        return path
    }, [currentFolder, folders])

    // --- Helpers ---

    const buildFolderTree = (parentId: string | null): FolderWithChildren[] => {
        return folders
            .filter((f) => f.parent_id === parentId)
            .map((folder) => ({
                ...folder,
                children: buildFolderTree(folder.id),
            }))
    }

    const toggleFolderExpand = (folderId: string) => {
        const newExpanded = new Set(expandedFolders)
        if (newExpanded.has(folderId)) {
            newExpanded.delete(folderId)
        } else {
            newExpanded.add(folderId)
        }
        setExpandedFolders(newExpanded)
    }

    const handleNavigate = (folderId: string | null) => {
        setSelectedFolderId(folderId)
        setIsMobileSidebarOpen(false)
    }

    // --- Actions ---

    const handleAddBookmark = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!user || !newBookmarkTitle || !newBookmarkUrl) return

        setIsSubmitting(true)
        try {
            const finalFolderId = targetFolderId === 'current'
                ? selectedFolderId
                : targetFolderId === 'root'
                    ? null
                    : targetFolderId

            if (editingBookmark) {
                // Update existing bookmark
                const { error } = await supabase
                    .from('bookmarks')
                    .update({
                        title: newBookmarkTitle,
                        url: newBookmarkUrl,
                        folder_id: finalFolderId,
                    })
                    .eq('id', editingBookmark.id)

                if (error) throw error

                // Optimistic Update (Realtime should handle it, but for safety)
                setBookmarks(prev => prev.map(b => b.id === editingBookmark.id ? { ...b, title: newBookmarkTitle, url: newBookmarkUrl, folder_id: finalFolderId } : b))

            } else {
                // Create new bookmark
                const { data, error } = await supabase
                    .from('bookmarks')
                    .insert({
                        title: newBookmarkTitle,
                        url: newBookmarkUrl,
                        user_id: user.id,
                        folder_id: finalFolderId,
                    })
                    .select()
                    .single()

                if (error) throw error

                if (data) {
                    setBookmarks(prev => [data, ...prev])
                }
            }

            // Reset Form and State
            setIsBookmarkModalOpen(false)
            setNewBookmarkTitle('')
            setNewBookmarkUrl('')
            setTargetFolderId('root')
            setEditingBookmark(null)

        } catch (error) {
            console.error('Error saving bookmark:', error)
            alert('Failed to save bookmark')
        } finally {
            setIsSubmitting(false)
        }
    }

    const openEditBookmarkModal = (bookmark: Bookmark) => {
        setEditingBookmark(bookmark)
        setNewBookmarkTitle(bookmark.title)
        setNewBookmarkUrl(bookmark.url)
        setTargetFolderId(bookmark.folder_id || 'root')
        setIsBookmarkModalOpen(true)
    }

    const handleCreateFolder = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!user || !newFolderName) return

        setIsSubmitting(true)
        try {
            const finalParentId = parentFolderId === 'current'
                ? selectedFolderId
                : parentFolderId === 'root'
                    ? null
                    : parentFolderId

            const { data, error } = await supabase
                .from('folders')
                .insert({
                    name: newFolderName,
                    parent_id: finalParentId,
                    user_id: user.id,
                })
                .select()
                .single()

            if (error) throw error

            if (data) {
                setFolders(prev => [...prev, data])
                setIsFolderModalOpen(false)
                setNewFolderName('')
                setParentFolderId('root')
            }
        } catch (error) {
            console.error('Error creating folder:', error)
            alert('Failed to create folder')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleSignOut = async () => {
        await supabase.auth.signOut()
        router.refresh()
    }

    const handleDeleteBookmark = async (id: string, e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        if (!confirm('Are you sure you want to delete this bookmark?')) return

        // Optimistic update
        const previousBookmarks = bookmarks
        setBookmarks(prev => prev.filter(b => b.id !== id))

        try {
            // Soft Delete: Update is_deleted to true
            const { error } = await supabase
                .from('bookmarks')
                .update({ is_deleted: true })
                .eq('id', id)

            if (error) throw error
        } catch (error) {
            console.error('Error deleting bookmark:', error)
            alert('Failed to delete bookmark')
            setBookmarks(previousBookmarks) // Revert
        }
    }

    // --- Realtime Subscription ---

    // Fetch latest data (Fallback for when Realtime fails or on focus)
    const fetchLatestData = async () => {
        if (!user) return
        try {
            const { data: latestBookmarks, error: bmError } = await supabase
                .from('bookmarks')
                .select('*')
                .eq('user_id', user.id)
                .eq('is_deleted', false) // Soft Delete Check
                .order('created_at', { ascending: false })

            if (bmError) throw bmError
            if (latestBookmarks) setBookmarks(latestBookmarks)

            const { data: latestFolders, error: flError } = await supabase
                .from('folders')
                .select('*')
                .eq('user_id', user.id)
                .eq('is_deleted', false) // Soft Delete Check
                .order('created_at', { ascending: true })

            if (flError) throw flError
            if (latestFolders) setFolders(latestFolders)

        } catch (error) {
            console.error('Error fetching latest data:', error)
        }
    }

    useEffect(() => {
        if (!user) return
        const userId = user.id
        // Unique channel per connection to avoid conflicts
        const channelName = `realtime-bookmarks-${userId}-${Math.random()}`

        // Subscribe to changes
        const channel = supabase
            .channel(channelName)
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'bookmarks',
                    filter: `user_id=eq.${userId}`, // Restored Filter
                },
                (payload) => {
                    // Update state based on event
                    if (payload.eventType === 'INSERT') {
                        const newBookmark = payload.new as Bookmark & { is_deleted: boolean }
                        // Only add if NOT deleted (though INSERT usually implies new/active)
                        if (!newBookmark.is_deleted) {
                            setBookmarks((prev) => {
                                if (prev.some((b) => b.id === newBookmark.id)) return prev
                                return [newBookmark, ...prev]
                            })
                        }
                    } else if (payload.eventType === 'UPDATE') {
                        // Handle Soft Delete via Realtime Update
                        const updatedBookmark = payload.new as Bookmark & { is_deleted: boolean }
                        if (updatedBookmark.is_deleted) {
                            setBookmarks((prev) => prev.filter((b) => b.id !== updatedBookmark.id))
                        }
                    }
                    // Also refresh fully to be safe
                    fetchLatestData()
                }
            )
            .subscribe()

        // Revalidate on window focus (handles tab switching if realtime fails)
        const onFocus = () => {
            fetchLatestData()
        }
        window.addEventListener('focus', onFocus)

        return () => {
            supabase.removeChannel(channel)
            window.removeEventListener('focus', onFocus)
        }
    }, [supabase, user?.id])

    // --- Context Menu Handlers ---

    useEffect(() => {
        const handleClick = () => setContextMenu(null)
        document.addEventListener('click', handleClick)
        return () => document.removeEventListener('click', handleClick)
    }, [])

    const handleContextMenu = (e: React.MouseEvent, folderId: string) => {
        e.preventDefault()
        e.stopPropagation()
        setContextMenu({ x: e.pageX, y: e.pageY, folderId })
    }

    const handleDeleteFolder = async () => {
        if (!contextMenu) return
        const { folderId } = contextMenu
        if (!confirm('Are you sure? This will move the folder to trash.')) return

        // Helper to find all descendant folder IDs
        const getAllDescendantIds = (id: string): string[] => {
            const children = folders.filter(f => f.parent_id === id)
            return [id, ...children.flatMap(c => getAllDescendantIds(c.id))]
        }

        const idsToDelete = getAllDescendantIds(folderId)

        // Optimistic update
        const previousFolders = folders
        const previousBookmarks = bookmarks
        const previousSelectedFolderId = selectedFolderId

        // Remove folders and bookmarks
        setFolders(prev => prev.filter(f => !idsToDelete.includes(f.id)))
        setBookmarks(prev => prev.filter(b => !b.folder_id || !idsToDelete.includes(b.folder_id)))

        // Navigate to root if current folder is deleted
        if (selectedFolderId && idsToDelete.includes(selectedFolderId)) {
            handleNavigate(null)
        }

        try {
            // Soft Delete: Update is_deleted to true
            const { error } = await supabase
                .from('folders')
                .update({ is_deleted: true })
                .eq('id', folderId)

            if (error) throw error
        } catch (error) {
            console.error('Error deleting folder:', error)
            alert('Failed to delete folder')
            // Revert
            setFolders(previousFolders)
            setBookmarks(previousBookmarks)
            if (previousSelectedFolderId !== selectedFolderId) {
                handleNavigate(previousSelectedFolderId)
            }
        } finally {
            setContextMenu(null)
        }
    }

    // --- Components ---

    const SidebarTreeItem = ({ folder, depth = 0 }: { folder: FolderWithChildren; depth?: number }) => {
        const isExpanded = expandedFolders.has(folder.id)
        const isSelected = selectedFolderId === folder.id
        const hasChildren = folder.children.length > 0

        return (
            <div className="select-none">
                <div
                    className={`
                        flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors duration-200
                        ${isSelected ? 'bg-blue-100 text-blue-700 font-medium' : 'text-slate-600 hover:bg-slate-100'}
                    `}
                    style={{ paddingLeft: `${depth * 1.5 + 0.75}rem` }}
                    onClick={() => handleNavigate(folder.id)}
                    onContextMenu={(e) => handleContextMenu(e, folder.id)}
                >
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            toggleFolderExpand(folder.id)
                        }}
                        className={`p-1 rounded-md hover:bg-slate-200/50 transition-colors ${!hasChildren ? 'invisible' : ''}`}
                    >
                        <svg className={`w-3 h-3 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                    <span className="truncate text-sm">{folder.name}</span>
                </div>
                {isExpanded && hasChildren && (
                    <div className="mt-1">
                        {folder.children.map(child => (
                            <SidebarTreeItem key={child.id} folder={child} depth={depth + 1} />
                        ))}
                    </div>
                )}
            </div>
        )
    }

    return (
        <div className="flex h-[calc(100vh-8rem)] gap-6 relative">
            {/* Mobile Header Toggle */}
            <div className="md:hidden absolute -top-16 left-0 z-50 flex items-center">
                <button
                    onClick={() => setIsMobileSidebarOpen(true)}
                    className="p-2 text-slate-600 hover:bg-slate-100 rounded-full"
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>

            {/* Mobile Sidebar Overlay */}
            {isMobileSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm md:hidden animate-in fade-in"
                    onClick={() => setIsMobileSidebarOpen(false)}
                />
            )}

            {/* Sidebar (Desktop + Mobile Drawer) */}
            <aside className={`
                fixed md:static inset-y-0 left-0 z-50 w-72 bg-white md:bg-white/60 backdrop-blur-md md:backdrop-blur-none border-r border-slate-200 md:border-white/60 shadow-2xl md:shadow-sm transform transition-transform duration-300 ease-in-out md:translate-x-0 md:flex flex-col glass-panel md:rounded-xl overflow-hidden
                ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="p-4 border-b border-slate-100 md:border-white/40 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        {/* Mobile Avatar */}
                        <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm md:hidden">
                            {user.email?.charAt(0).toUpperCase()}
                        </div>
                        {/* Desktop User Info */}
                        <div className="hidden md:block">
                            <p className="text-sm font-semibold text-slate-800 truncate max-w-[150px]">{user.user_metadata?.full_name || 'User'}</p>
                            <p className="text-xs text-slate-500 truncate max-w-[150px]">{user.email}</p>
                        </div>
                    </div>
                    {/* Sign Out (Desktop: Button, Mobile: Icon) */}
                    <button onClick={handleSignOut} className="text-red-800 hover:bg-red-50 transition-colors" title="Sign Out">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-2 custom-scrollbar">
                    {/* Navigation Items */}
                    <div
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors duration-200 mb-1 ${selectedFolderId === null ? 'bg-blue-100 text-blue-700 font-medium' : 'text-slate-600 hover:bg-slate-100'}`}
                        onClick={() => handleNavigate(null)}
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                        <span className="text-sm">Home (All)</span>
                    </div>

                    {/* Only show tree on desktop */}
                    <div className="hidden md:block mt-4">
                        <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Folders</p>
                        {buildFolderTree(null).map(folder => (
                            <SidebarTreeItem key={folder.id} folder={folder} />
                        ))}
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col glass-panel md:rounded-xl border md:border border-white/60 bg-white/60 shadow-sm overflow-hidden w-full relative">

                {/* Header / Breadcrumbs */}
                <div className="p-4 border-b border-white/40 flex items-center justify-between gap-4 bg-white/40 backdrop-blur-sm sticky top-0 z-30">
                    <div className="flex-1 overflow-hidden">
                        <div className="flex items-center text-sm text-slate-500 whitespace-nowrap overflow-x-auto no-scrollbar mask-gradient-right">
                            <button
                                onClick={() => handleNavigate(null)}
                                className={`hover:text-blue-600 transition-colors ${selectedFolderId === null ? 'font-bold text-slate-800' : ''}`}
                            >
                                Home
                            </button>
                            {breadcrumbs.map((folder, index) => (
                                <div key={folder.id} className="flex items-center">
                                    <svg className="w-4 h-4 mx-1 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                    <button
                                        onClick={() => handleNavigate(folder.id)}
                                        className={`hover:text-blue-600 transition-colors ${index === breadcrumbs.length - 1 ? 'font-bold text-slate-800' : ''}`}
                                    >
                                        {folder.name}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex gap-3">
                        <button
                            onClick={() => { setParentFolderId(selectedFolderId || 'root'); setIsFolderModalOpen(true) }}
                            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg shadow-sm hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-[0.98]"
                        >
                            <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>
                            <span>New Folder</span>
                        </button>
                        <button
                            onClick={() => {
                                setTargetFolderId(selectedFolderId || 'root');
                                setEditingBookmark(null);
                                setNewBookmarkTitle('');
                                setNewBookmarkUrl('');
                                setIsBookmarkModalOpen(true);
                            }}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg shadow-md transition-all active:scale-[0.98] shadow-blue-200 btn-primary"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                            <span>Add Bookmark</span>
                        </button>
                    </div>
                </div>

                {/* Content List */}
                <div className="flex-1 overflow-y-auto p-4">
                    {/* Empty State */}
                    {subfolders.length === 0 && currentBookmarks.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400">
                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <p className="text-slate-500 text-sm mb-4">This folder is empty</p>
                            <button
                                onClick={() => {
                                    setTargetFolderId(selectedFolderId || 'root');
                                    setEditingBookmark(null);
                                    setNewBookmarkTitle('');
                                    setNewBookmarkUrl('');
                                    setIsBookmarkModalOpen(true);
                                }}
                                type="button"
                                className="px-5 py-2.5 bg-purple-600 text-white text-sm font-medium rounded-lg shadow-md hover:bg-purple-700 hover:shadow-lg transition-all active:scale-[0.98] shadow-purple-200 flex items-center gap-2 mx-auto"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                                Add your first bookmark
                            </button>
                        </div>
                    )}

                    {/* Subfolders Grid/List */}
                    {subfolders.length > 0 && (
                        <div className="mb-6">
                            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Folders</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                                {subfolders.map(folder => (
                                    <div
                                        key={folder.id}
                                        onClick={() => handleNavigate(folder.id)}
                                        onContextMenu={(e) => handleContextMenu(e, folder.id)}
                                        className="group p-3 bg-white border border-slate-200 rounded-lg shadow-sm hover:shadow-md hover:border-blue-300 cursor-pointer transition-all flex items-center gap-3"
                                    >
                                        <svg className="w-8 h-8 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" /></svg>
                                        <span className="font-medium text-slate-700 truncate flex-1 block">{folder.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Bookmarks Grid/List */}
                    {currentBookmarks.length > 0 && (
                        <div>
                            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Bookmarks</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                {currentBookmarks.map(bookmark => (
                                    <a
                                        key={bookmark.id}
                                        href={bookmark.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group relative p-3 bg-white border border-slate-200 rounded-lg shadow-sm hover:shadow-md hover:border-blue-300 transition-all flex items-start gap-3"
                                    >
                                        <div className="w-8 h-8 rounded bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                                        </div>
                                        <div className="flex-1 min-w-0 pr-20">
                                            <h4 className="text-sm font-medium text-slate-800 truncate group-hover:text-blue-600 transition-colors">{bookmark.title}</h4>
                                            <p className="text-xs text-slate-400 truncate mt-0.5">{bookmark.url}</p>
                                        </div>
                                        <div className="absolute top-2 right-2 flex justify-end gap-1 opacity-100 xl:opacity-0 xl:group-hover:opacity-100 transition-all">
                                            <button
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    e.stopPropagation();
                                                    openEditBookmarkModal(bookmark);
                                                }}
                                                className="p-2 text-blue-500 hover:text-blue-500 hover:bg-blue-50 rounded-md"
                                                title="Edit Bookmark"
                                            >
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                            </button>
                                            <button
                                                onClick={(e) => handleDeleteBookmark(bookmark.id, e)}
                                                className="p-2 text-red-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-all"
                                                title="Delete Bookmark"
                                            >
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Mobile Floating Action Button (FAB) */}
                <div className="md:hidden absolute bottom-6 right-6 z-40 flex flex-col gap-3">
                    <button
                        onClick={() => { setParentFolderId(selectedFolderId || 'root'); setIsFolderModalOpen(true) }}
                        className="w-12 h-12 bg-white text-slate-600 rounded-full shadow-lg border border-slate-100 flex items-center justify-center hover:bg-slate-50 active:scale-95 transition-all"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" /></svg>
                    </button>
                    <button
                        onClick={() => {
                            setTargetFolderId(selectedFolderId || 'root');
                            setEditingBookmark(null);
                            setNewBookmarkTitle('');
                            setNewBookmarkUrl('');
                            setIsBookmarkModalOpen(true);
                        }}
                        className="w-14 h-14 btn-primary text-white rounded-full shadow-xl flex items-center justify-center active:scale-95 transition-all"
                    >
                        <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    </button>
                </div>
            </main>

            {/* --- Modals (Reuse existing logic/style, just minimal updates if needed) --- */}
            {/* Add Bookmark Modal */}
            {isBookmarkModalOpen && (
                <div className="absolute inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 animate-in zoom-in-95 duration-200">
                        <h3 className="text-lg font-bold text-slate-800 mb-4">{editingBookmark ? 'Edit Bookmark' : 'New Bookmark'}</h3>
                        <form onSubmit={handleAddBookmark} className="space-y-4">
                            <input type="text" placeholder="Title" required value={newBookmarkTitle} onChange={e => setNewBookmarkTitle(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-1 focus:ring-blue-500 outline-none" />
                            <input type="url" placeholder="https://example.com" required value={newBookmarkUrl} onChange={e => setNewBookmarkUrl(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-1 focus:ring-blue-500 outline-none" />
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                                    <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                                    </svg>
                                    Create In
                                </label>
                                <select value={targetFolderId} onChange={e => setTargetFolderId(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
                                    {/* <option value="current">Current Folder</option> */}
                                    <option value="root">Home</option>
                                    {folders.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
                                </select>
                                <p className="text-xs text-slate-500 mt-1">This bookmark will be saved inside the selected location.</p>
                            </div>
                            <div className="flex gap-2 pt-2">
                                <button type="button" onClick={() => setIsBookmarkModalOpen(false)} className="flex-1 py-2 btn-secondary rounded-lg">Cancel</button>
                                <button type="submit" disabled={isSubmitting} className="flex-1 py-2 btn-primary rounded-lg disabled:opacity-50">{isSubmitting ? '...' : 'Save'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Create Folder Modal */}
            {isFolderModalOpen && (
                <div className="absolute inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 animate-in zoom-in-95 duration-200">
                        <h3 className="text-lg font-bold text-slate-800 mb-4">New Folder</h3>
                        <form onSubmit={handleCreateFolder} className="space-y-4">
                            <input type="text" placeholder="Folder Name" required value={newFolderName} onChange={e => setNewFolderName(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-1 focus:ring-blue-500 outline-none" />
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                                    <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                                    </svg>
                                    Create In
                                </label>
                                <select value={parentFolderId} onChange={e => setParentFolderId(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-slate-200 outline-none bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
                                    {/* <option value="current">Current Folder (Nested)</option> */}
                                    <option value="root">Home</option>
                                    {folders.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
                                </select>
                                <p className="text-xs text-slate-500 mt-1">This folder will be created inside the selected location.</p>
                            </div>
                            <div className="flex gap-2 pt-2">
                                <button type="button" onClick={() => setIsFolderModalOpen(false)} className="flex-1 py-2 btn-secondary rounded-lg">Cancel</button>
                                <button type="submit" disabled={isSubmitting} className="flex-1 py-2 btn-primary rounded-lg disabled:opacity-50">{isSubmitting ? '...' : 'Create'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Context Menu Portal/Absolute */}
            {contextMenu && (
                <div
                    className="fixed z-[70] bg-white rounded-lg shadow-xl border border-slate-100 py-1 min-w-[160px] animate-in fade-in zoom-in-95 duration-100"
                    style={{ top: contextMenu.y, left: contextMenu.x }}
                >
                    <button
                        onClick={handleDeleteFolder}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Delete Folder
                    </button>
                </div>
            )}


        </div>
    )
}
