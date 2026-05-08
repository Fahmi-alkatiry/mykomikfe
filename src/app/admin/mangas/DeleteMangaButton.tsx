"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"

export function DeleteMangaButton({ mangaId, token }: { mangaId: string, token: string }) {
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this comic? All chapters and images will be permanently removed (CASCADE).")) {
      return
    }

    setIsDeleting(true)
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/mangas/${mangaId}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      })
      
      const data = await res.json()
      if (res.ok && data.retcode === 0) {
        router.refresh()
      } else {
        alert(data.message || "Failed to delete manga")
      }
    } catch (e) {
      console.error(e)
      alert("Something went wrong")
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <Button 
      variant="destructive" 
      size="sm" 
      className="h-8 w-8 p-0"
      onClick={handleDelete}
      disabled={isDeleting}
      title="Delete Manga"
    >
      <Trash2 className="h-4 w-4" />
    </Button>
  )
}
