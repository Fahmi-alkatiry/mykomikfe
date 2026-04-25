"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Play } from "lucide-react"

interface Props {
  mangaId: string;
  firstChapterId?: string;
}

export function ContinueReadingButton({ mangaId, firstChapterId }: Props) {
  const [historyChapterId, setHistoryChapterId] = useState<string | null>(null)
  const [historyChapterNumber, setHistoryChapterNumber] = useState<number | string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const storedHistoryStr = localStorage.getItem("comic_history")
      if (storedHistoryStr) {
        const historyArray = JSON.parse(storedHistoryStr)
        const mangaHistory = historyArray.find((item: any) => item.manga_id === mangaId)
        if (mangaHistory) {
          setHistoryChapterId(mangaHistory.chapter_id)
          setHistoryChapterNumber(mangaHistory.chapter_number)
        }
      }
    } catch (e) {
      console.error("Failed to parse history", e)
    }
  }, [mangaId])

  // Cegah hydration mismatch dengan me-render wujud default yang identik tapi dikunci (loading)
  if (!mounted) {
    return (
      <button className="inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm transition-colors h-9 px-4 w-full font-semibold bg-primary/20 text-primary-foreground/50 animate-pulse pointer-events-none">
        <Play className="mr-2 h-4 w-4" fill="currentColor" />
        Loading...
      </button>
    )
  }

  // Jika history eksis
  if (historyChapterId) {
    return (
      <Link 
        href={`/read/${historyChapterId}`}
        className="inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 px-4 w-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
      >
        <Play className="mr-2 h-4 w-4" fill="currentColor" />
        Continue Ch. {historyChapterNumber}
      </Link>
    )
  }

  // Fallback awal (Baca Pertama)
  return (
    <Link 
      href={firstChapterId ? `/read/${firstChapterId}` : '#'}
      className="inline-flex items-center justify-center whitespace-nowrap rounded-lg text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 h-9 px-4 w-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
    >
      <Play className="mr-2 h-4 w-4" fill="currentColor" />
      Read First
    </Link>
  )
}
