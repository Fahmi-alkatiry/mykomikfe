"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Bookmark, BookmarkCheck } from "lucide-react"
import { useRouter } from "next/navigation"

export function BookmarkButton({ mangaId }: { mangaId: string }) {
  const { data: session } = useSession()
  const router = useRouter()
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Cek status awal bookmark jika login
    if (session?.accessToken) {
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/bookmarks`, {
        headers: { "Authorization": `Bearer ${session.accessToken}` }
      })
      .then(res => res.json())
      .then(data => {
        if (data.data) {
          const found = data.data.some((b: any) => b.manga_id === mangaId)
          setIsBookmarked(found)
        }
        setIsLoading(false)
      })
      .catch(() => setIsLoading(false))
    } else {
      setIsLoading(false)
    }
  }, [mangaId, session])

  const toggleBookmark = async () => {
    if (!session?.accessToken) {
      // Harusnya redirect ke login
      router.push('/login')
      return
    }

    setIsLoading(true)
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/bookmark`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${session.accessToken}`
        },
        body: JSON.stringify({ manga_id: mangaId })
      })
      const data = await res.json()
      if (res.ok && data.retcode === 0) {
        setIsBookmarked(!isBookmarked)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button 
      variant={isBookmarked ? "default" : "outline"} 
      className="w-full"
      onClick={toggleBookmark}
      disabled={isLoading}
    >
      {isBookmarked ? (
        <>
          <BookmarkCheck className="mr-2 h-4 w-4" fill="currentColor" />
          Bookmarked
        </>
      ) : (
        <>
          <Bookmark className="mr-2 h-4 w-4" />
          Add to Bookmark
        </>
      )}
    </Button>
  )
}
