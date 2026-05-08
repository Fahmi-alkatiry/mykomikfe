"use client"

import { useState, use } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { ArrowLeft, UploadCloud } from "lucide-react"

export default function BulkUploadPage({ params }: { params: Promise<{ manga_id: string }> }) {
  const resolvedParams = use(params)
  const { manga_id } = resolvedParams
  
  const router = useRouter()
  const { data: session } = useSession()
  const [isLoading, setIsLoading] = useState(false)
  
  const [chapterNumber, setChapterNumber] = useState("")
  const [chapterTitle, setChapterTitle] = useState("")
  const [urls, setUrls] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const imageUrlsArray = urls.split("\n").map(url => url.trim()).filter(Boolean)

    if (imageUrlsArray.length === 0) {
      alert("Please provide at least one valid image URL.")
      setIsLoading(false)
      return
    }

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/mangas/${manga_id}/chapters`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${session?.accessToken}`
        },
        body: JSON.stringify({
          chapter_number: parseFloat(chapterNumber),
          chapter_title: chapterTitle,
          image_urls: imageUrlsArray
        })
      })

      const data = await res.json()
      if (res.ok && data.retcode === 0) {
        router.push(`/admin/mangas/${manga_id}/chapters`)
        router.refresh()
      } else {
        alert(data.message || "Failed to upload chapter")
      }
    } catch (error) {
      console.error(error)
      alert("Error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href={`/admin/mangas/${manga_id}/chapters`}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Bulk Upload Chapter</h1>
          <p className="text-muted-foreground mt-1">Instantly create a chapter with multiple image URLs.</p>
        </div>
      </div>

      <Card className="bg-background/60 backdrop-blur border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UploadCloud className="h-5 w-5 text-primary" />
            Chapter Details
          </CardTitle>
          <CardDescription>
            Enter the CDN URLs of the manga pages in order. Each URL must be on a new line.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Chapter Number *</label>
                <Input required type="number" step="0.1" placeholder="e.g. 15.5" value={chapterNumber} onChange={e => setChapterNumber(e.target.value)} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Chapter Title (Optional)</label>
                <Input placeholder="e.g. The Beginning" value={chapterTitle} onChange={e => setChapterTitle(e.target.value)} />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium">Image URLs (One per line) *</label>
                <span className="text-xs text-muted-foreground">
                  {urls.split("\n").filter(u => u.trim()).length} pages detected
                </span>
              </div>
              <Textarea 
                required 
                className="min-h-[300px] font-mono text-xs whitespace-pre" 
                placeholder="https://cdn.example.com/page1.jpg&#10;https://cdn.example.com/page2.jpg&#10;https://cdn.example.com/page3.jpg"
                value={urls} 
                onChange={e => setUrls(e.target.value)} 
              />
            </div>
            
            <div className="pt-4 border-t border-border/50 flex justify-end">
              <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
                {isLoading ? "Processing..." : "Upload Chapter"}
              </Button>
            </div>
          </CardContent>
        </form>
      </Card>
    </div>
  )
}
