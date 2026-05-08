import Link from "next/link"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { Button } from "@/components/ui/button"
import { Plus, Edit, List, Trash2 } from "lucide-react"
import { DeleteMangaButton } from "./DeleteMangaButton"

export default async function AdminMangasPage() {
  const session = await getServerSession(authOptions)

  let mangas = []
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/mangas`, {
      headers: { "Authorization": `Bearer ${session?.accessToken}` },
      cache: 'no-store'
    })
    const data = await res.json()
    if (data.retcode === 0) {
      mangas = data.data
    }
  } catch (error) {
    console.error("Failed to fetch admin mangas:", error)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manga Management</h1>
          <p className="text-muted-foreground mt-1">Manage comics, chapters, and data.</p>
        </div>
        <Link href="/admin/mangas/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Manga
          </Button>
        </Link>
      </div>

      <div className="rounded-md border border-border/50 overflow-hidden bg-background">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border/50">
              <tr>
                <th className="px-6 py-4 font-medium">Title</th>
                <th className="px-6 py-4 font-medium">Chapters</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Date Added</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {mangas.length > 0 ? (
                mangas.map((manga: any) => (
                  <tr key={manga.manga_id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 font-medium text-foreground max-w-[250px] truncate">
                      {manga.title}
                    </td>
                    <td className="px-6 py-4">
                      {manga._count?.chapters || 0}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20">
                        {manga.status === 1 ? 'Ongoing' : 'Completed'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {new Date(manga.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <Link href={`/admin/mangas/${manga.manga_id}/chapters`}>
                        <Button variant="outline" size="sm" className="h-8">
                          <List className="h-4 w-4 mr-2" /> Chapters
                        </Button>
                      </Link>
                      <DeleteMangaButton mangaId={manga.manga_id} token={session?.accessToken || ""} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                    No mangas found. Click 'Add Manga' to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
