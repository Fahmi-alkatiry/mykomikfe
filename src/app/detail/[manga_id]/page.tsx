import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Play, Star, List, Clock, ChevronRight } from "lucide-react"
import { fetchFromAPI } from "@/lib/api"
import { ContinueReadingButton } from "@/components/ContinueReadingButton"
import { BookmarkButton } from "@/components/BookmarkButton"

export default async function DetailPage({
  params,
}: {
  params: Promise<{ manga_id: string }>
}) {
  const resolvedParams = await params
  const { manga_id } = resolvedParams

  // Simulasi fetch detail manga secara parallel
  const [detailRes, chaptersRes] = await Promise.all([
    fetchFromAPI(`/komik/detail?manga_id=${manga_id}`, { next: { revalidate: 60 } }),
    fetchFromAPI(`/komik/chapterlist?manga_id=${manga_id}&limit=9999`, { next: { revalidate: 60 } })
  ])

  if (!detailRes?.data) {
    notFound()
  }

  const manga = detailRes.data
  const chapters = chaptersRes?.data || []

  // Ensure manga dates exist formatting
  const releasedYear = manga.release_year || "Unknown"
  const typeFormat = (manga.format || manga.type || "Unknown").toUpperCase()

  return (
    <div className="container mx-auto px-4 py-8 max-w-screen-xl">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Left Column: Cover & Quick Actions */}
        <div className="flex-shrink-0 w-full md:w-[280px] lg:w-[320px] mx-auto lg:mx-0">
          <div className="relative aspect-[2/3] w-full rounded-2xl overflow-hidden shadow-xl border border-border/50 bg-muted mb-6">
            <Image 
              src={manga.cover_image_url || 'https://via.placeholder.com/400x600'} 
              alt={manga.title} 
              fill 
              className="object-cover" 
              priority
            />
          </div>
          
          <div className="grid grid-cols-2 gap-3 mb-6">
            <ContinueReadingButton 
              mangaId={manga_id} 
              firstChapterId={chapters.length > 0 ? chapters[chapters.length - 1].chapter_id : undefined} 
            />
            <Link 
              href={chapters.length > 0 ? `/read/${chapters[0].chapter_id}` : '#'}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 px-4 w-full font-semibold border border-input bg-background hover:bg-accent hover:text-accent-foreground"
            >
              <List className="mr-2 h-4 w-4" />
              Latest
            </Link>
          </div>
          
          <div className="mb-6">
            <BookmarkButton mangaId={manga_id} />
          </div>

          <div className="border border-border/50 rounded-xl p-5 bg-card text-card-foreground shadow-sm">
            <div className="flex items-center justify-between mb-4 border-b border-border/50 pb-4">
              <div className="flex items-center gap-1.5 text-yellow-500">
                <Star className="h-5 w-5 fill-current" />
                <span className="font-bold text-lg">{manga.rating || 'N/A'}</span>
              </div>
              <Badge variant="secondary" className="font-medium bg-muted text-muted-foreground uppercase text-[10px]">
                {manga.status === 1 ? 'Ongoing' : 'Completed'}
              </Badge>
            </div>
            
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Type</dt>
                <dd className="font-medium text-foreground">{typeFormat}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Released</dt>
                <dd className="font-medium text-foreground">{releasedYear}</dd>
              </div>
              <div className="flex justify-between items-center">
                <dt className="text-muted-foreground">Author</dt>
                <dd className="font-medium text-foreground text-right max-w-[150px] truncate" title={manga.authors?.map((a:any)=>a.name).join(', ') || 'Unknown'}>
                  {manga.authors && manga.authors.length > 0 ? manga.authors.map((a:any)=>a.name).join(', ') : 'Unknown'}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right Column: Info & Chapters */}
        <div className="flex-1 min-w-0">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">{manga.title}</h1>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {manga.genres?.map((genre: any) => (
                <Badge key={genre.id || genre.name} variant="secondary" className="px-3 py-1 text-sm bg-muted text-muted-foreground hover:bg-muted/80 transition-colors">
                  {genre.name}
                </Badge>
              ))}
            </div>

            <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none text-muted-foreground">
              <h3 className="text-lg font-semibold text-foreground mb-3 border-b border-border/50 pb-2">Synopsis</h3>
              <p className="whitespace-pre-line leading-relaxed">{manga.description || 'No synopsis available.'}</p>
            </div>
          </div>

          {/* Chapter List */}
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-border/50 pb-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <List className="h-5 w-5" /> 
                Chapters
              </h3>
              <span className="text-sm font-medium text-muted-foreground bg-muted px-3 py-1 rounded-full">
                {chapters.length} Chapters
              </span>
            </div>

            {chapters.length > 0 ? (
              <div className="bg-card border border-border/50 rounded-xl overflow-hidden shadow-sm">
                <div className="max-h-[600px] overflow-y-auto [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full">
                  {chapters.map((chapter: any) => (
                    <Link 
                      key={chapter.chapter_id} 
                      href={`/read/${chapter.chapter_id}`}
                      className="flex justify-between items-center p-4 border-b border-border/50 last:border-0 hover:bg-muted/50 transition-colors group"
                    >
                      <div className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        Chapter {chapter.chapter_number}
                      </div>
                      <div className="flex items-center gap-4 text-muted-foreground text-sm">
                        <span className="flex items-center gap-1.5 hidden sm:flex">
                          <Clock className="w-3.5 h-3.5" />
                          {new Date(chapter.created_at).toLocaleDateString()}
                        </span>
                        <ChevronRight className="w-4 h-4 text-muted-foreground/50 group-hover:text-primary transition-colors" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center p-8 border border-dashed rounded-xl border-border">
                <p className="text-muted-foreground">No chapters available yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
