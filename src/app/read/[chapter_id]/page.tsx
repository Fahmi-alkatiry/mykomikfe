import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react"
import { fetchFromAPI } from "@/lib/api"
import { HistoryTracker } from "@/components/HistoryTracker"
import { ReadingProgressBar } from "@/components/ReadingProgressBar"
import { ChapterSelect } from "@/components/ChapterSelect"
import { ComicViewer } from "@/components/ComicViewer"

export default async function ReadPage({
  params,
}: {
  params: Promise<{ chapter_id: string }>
}) {
  const resolvedParams = await params
  const { chapter_id } = resolvedParams

  const res = await fetchFromAPI(`/komik/getimage?chapter_id=${chapter_id}`, { next: { revalidate: 3600 } })

  if (!res?.data) {
    notFound()
  }

  const chapterData = res.data
  const images = chapterData.chapter?.data || []

  // Ambil data chapters secara sekuensial
  const listRes = await fetchFromAPI(`/komik/chapterlist?manga_id=${chapterData.manga_id}&limit=9999`, { next: { revalidate: 3600 } })
  const allChapters = listRes?.data || []

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col items-center">
      <ReadingProgressBar />
      <HistoryTracker 
        mangaId={chapterData.manga_id} 
        chapterId={chapterData.chapter_id} 
        chapterNumber={chapterData.chapter_number} 
      />

      {/* Top Floating Nav */}
      <div className="sticky top-0 z-50 w-full bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 shadow-sm transition-all">
        <div className="container mx-auto px-4 h-14 max-w-screen-md flex items-center justify-between">
          <Link 
            href={`/detail/${chapterData.manga_id}`}
            className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-none h-9 px-3 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-full"
          >
            <ArrowLeft className="mr-2 w-4 h-4" />
            <span className="hidden sm:inline">Back to Manga</span>
          </Link>
          
          <div className="text-center flex-1 flex justify-center">
            {allChapters.length > 0 ? (
              <ChapterSelect chapters={allChapters} currentChapterId={chapter_id} />
            ) : (
              <h1 className="font-bold text-sm sm:text-base leading-tight">
                Chapter {chapterData.chapter_number}
              </h1>
            )}
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            {chapterData.prev_chapter_id ? (
              <Link 
                href={`/read/${chapterData.prev_chapter_id}`}
                className="inline-flex items-center justify-center whitespace-nowrap h-8 w-8 rounded-full border border-zinc-800 bg-zinc-950 hover:bg-zinc-900 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="sr-only">Previous Chapter</span>
              </Link>
            ) : (
              <Button variant="outline" size="icon" className="h-8 w-8 rounded-full border-zinc-800 bg-zinc-950 opacity-50 pointer-events-none" disabled>
                <ChevronLeft className="w-4 h-4" />
                <span className="sr-only">Previous Chapter</span>
              </Button>
            )}

            {chapterData.next_chapter_id ? (
              <Link 
                href={`/read/${chapterData.next_chapter_id}`}
                className="inline-flex items-center justify-center whitespace-nowrap h-8 w-8 rounded-full border border-zinc-800 bg-zinc-950 hover:bg-zinc-900 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <ChevronRight className="w-4 h-4" />
                <span className="sr-only">Next Chapter</span>
              </Link>
            ) : (
              <Button variant="outline" size="icon" className="h-8 w-8 rounded-full border-zinc-800 bg-zinc-950 opacity-50 pointer-events-none" disabled>
                <ChevronRight className="w-4 h-4" />
                <span className="sr-only">Next Chapter</span>
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Comic Reader Area */}
      <div className="w-full mx-auto min-h-screen">
        <ComicViewer images={images} />
      </div>

      {/* Bottom Navigation */}
      <div className="w-full bg-zinc-950 border-t border-zinc-900 py-8">
        <div className="container mx-auto max-w-screen-md px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          {chapterData.prev_chapter_id ? (
            <Link 
              href={`/read/${chapterData.prev_chapter_id}`}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring h-9 px-4 py-2 w-full sm:w-auto border border-zinc-800 text-zinc-300 hover:bg-zinc-900 hover:text-white"
            >
              <ChevronLeft className="mr-2 w-4 h-4" />
              Previous Chapter
            </Link>
          ) : (
            <Button variant="outline" className="w-full sm:w-auto border-zinc-800 text-zinc-300 opacity-50 pointer-events-none" disabled>
              <ChevronLeft className="mr-2 w-4 h-4" />
              Previous Chapter
            </Button>
          )}

          <p className="text-sm font-medium text-zinc-500">
            End of Chapter {chapterData.chapter_number}
          </p>

          {chapterData.next_chapter_id ? (
            <Link 
              href={`/read/${chapterData.next_chapter_id}`}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring h-9 px-4 py-2 w-full sm:w-auto bg-white text-black hover:bg-zinc-200"
            >
              Next Chapter
              <ChevronRight className="ml-2 w-4 h-4" />
            </Link>
          ) : (
            <Button variant="default" className="w-full sm:w-auto bg-white text-black opacity-50 pointer-events-none" disabled>
              Next Chapter
              <ChevronRight className="ml-2 w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
