import Link from "next/link"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { Button } from "@/components/ui/button"
import { Plus, ArrowLeft } from "lucide-react"

export default async function AdminChaptersPage({ params }: { params: Promise<{ manga_id: string }> }) {
  const session = await getServerSession(authOptions)
  const resolvedParams = await params
  const { manga_id } = resolvedParams

  let chapters = []
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/komik/chapterlist?manga_id=${manga_id}&limit=9999`, {
      cache: 'no-store'
    })
    const data = await res.json()
    if (data.retcode === 0) {
      chapters = data.data
    }
  } catch (error) {
    console.error("Failed to fetch chapters:", error)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/admin/mangas">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Chapters Management</h1>
            <p className="text-muted-foreground mt-1">Manga ID: {manga_id}</p>
          </div>
        </div>
        <Link href={`/admin/mangas/${manga_id}/chapters/new`}>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Bulk Upload Chapter
          </Button>
        </Link>
      </div>

      <div className="rounded-md border border-border/50 overflow-hidden bg-background">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/50 border-b border-border/50">
              <tr>
                <th className="px-6 py-4 font-medium">Chapter Number</th>
                <th className="px-6 py-4 font-medium">Release Date</th>
                <th className="px-6 py-4 font-medium">Views</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {chapters.length > 0 ? (
                chapters.map((chapter: any) => (
                  <tr key={chapter.chapter_id} className="hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4 font-medium text-foreground">
                      Chapter {chapter.chapter_number}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {new Date(chapter.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      {chapter.view_count || 0}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <Button variant="destructive" size="sm" className="h-8">Delete</Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-muted-foreground">
                    No chapters found. Click 'Bulk Upload Chapter' to add one.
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
