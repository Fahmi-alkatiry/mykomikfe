"use client"

import { useEffect } from "react"
import { useSession } from "next-auth/react"

interface Props {
  mangaId: string;
  chapterId: string;
  chapterNumber: number | string;
}

export function HistoryTracker({ mangaId, chapterId, chapterNumber }: Props) {
  const { data: session } = useSession()

  useEffect(() => {
    try {
      const storedHistoryStr = localStorage.getItem("comic_history")
      let historyArray = storedHistoryStr ? JSON.parse(storedHistoryStr) : []
      if (!Array.isArray(historyArray)) historyArray = []

      // Hilangkan history manga ini sebelumnya jika ada (agar tidak duplikat)
      historyArray = historyArray.filter((item: any) => item.manga_id !== mangaId)
      
      // Tambahkan data baca terbaru ke urutan terdepan
      historyArray.unshift({
        manga_id: mangaId,
        chapter_id: chapterId,
        chapter_number: chapterNumber,
        timestamp: Date.now()
      })

      // Batasi history maksimal 50 komik terakhir untuk menghemat storage
      if (historyArray.length > 50) {
        historyArray = historyArray.slice(0, 50)
      }

      localStorage.setItem("comic_history", JSON.stringify(historyArray))

      // Trigger hitungan view otomatis di latar belakang (F-05)
      fetch(process.env.NEXT_PUBLIC_API_URL ? `${process.env.NEXT_PUBLIC_API_URL}/komik/addview` : `${process.env.NEXT_PUBLIC_API_URL}/komik/addview`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ manga_id: mangaId, chapter_id: chapterId })
      }).catch(err => console.error("Failed to add view", err));

      // Jika user login, sinkronisasi ke Cloud History (F-03)
      if (session?.accessToken) {
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/history`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${session.accessToken}`
          },
          body: JSON.stringify({ manga_id: mangaId, chapter_id: chapterId })
        }).catch(err => console.error("Failed to sync cloud history", err));
      }

    } catch (e) {
      console.error("Failed to save reading history", e)
    }
  }, [mangaId, chapterId, chapterNumber, session])

  // Komponen transparan, tidak me-render elemen UI apapun
  return null
}
