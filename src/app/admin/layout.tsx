import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"
import Link from "next/link"
import { LayoutDashboard, Book, LogOut } from "lucide-react"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  // Proteksi: Hanya user dengan role 'admin' yang boleh masuk
  if (!session || session.user?.role !== 'admin') {
    redirect('/')
  }

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] bg-zinc-950/50">
      {/* Sidebar Admin */}
      <aside className="w-64 border-r border-border/50 bg-background/50 backdrop-blur-sm hidden md:block">
        <div className="p-6">
          <h2 className="text-lg font-bold tracking-tight text-primary mb-6">Admin Panel</h2>
          <nav className="space-y-2">
            <Link href="/admin" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
              <LayoutDashboard className="h-4 w-4" />
              Dashboard
            </Link>
            <Link href="/admin/mangas" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:bg-muted">
              <Book className="h-4 w-4" />
              Mangas
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
