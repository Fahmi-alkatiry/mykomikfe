import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Bookmark, Clock } from "lucide-react"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"

export default async function BookmarksPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/login')
  }

  let bookmarks = []
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/bookmarks`, {
      headers: { "Authorization": `Bearer ${session.accessToken}` },
      cache: "no-store"
    })
    const data = await res.json()
    if (data.retcode === 0) {
      bookmarks = data.data || []
    }
  } catch (error) {
    console.error("Failed to fetch bookmarks:", error)
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-screen-2xl min-h-screen">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4 border-b border-border/50 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight inline-flex items-center gap-2">
            My Bookmarks
            <Bookmark className="text-primary w-6 h-6" fill="currentColor" />
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">Your personal comic collection.</p>
        </div>
      </div>

      {bookmarks.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6 mb-12">
          {bookmarks.map((b: any) => {
            const manga = b.manga
            if (!manga) return null
            return (
              <Card key={b.manga_id} className="overflow-hidden group border-border/50 bg-background hover:border-border/80 transition-colors h-full flex flex-col cursor-pointer">
                <Link href={`/detail/${manga.manga_id}`} className="flex flex-col h-full">
                  <div className="relative aspect-[2/3] overflow-hidden">
                    <Image 
                      src={manga.cover_image_url || 'https://via.placeholder.com/300x450'} 
                      alt={manga.title} 
                      fill 
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute top-2 right-2">
                      <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm pointer-events-none text-xs px-2 py-0.5 shadow-sm uppercase font-bold text-[9px]">
                        BOOKMARKED
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-3 sm:p-4 flex flex-col gap-1 flex-1">
                    <h3 className="font-semibold text-sm sm:text-base line-clamp-2 leading-tight group-hover:text-primary transition-colors">{manga.title}</h3>
                  </CardContent>
                </Link>
              </Card>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-20 border border-dashed rounded-xl border-border">
          <h3 className="text-lg font-semibold mb-2">No bookmarks yet</h3>
          <p className="text-muted-foreground">Go to a comic detail page to add it to your collection.</p>
        </div>
      )}
    </div>
  )
}
