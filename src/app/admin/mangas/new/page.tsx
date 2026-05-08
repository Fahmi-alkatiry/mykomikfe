"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function NewMangaPage() {
  const router = useRouter()
  const { data: session } = useSession()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    alternative_title: "",
    description: "",
    cover_image_url: "",
    release_year: "",
    status: 1,
    format: "Manga",
    genres: "",
    authors: ""
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Parsing string to arrays
    const payload = {
      ...formData,
      genres: formData.genres.split(",").map(g => g.trim()).filter(Boolean),
      authors: formData.authors.split(",").map(a => a.trim()).filter(Boolean),
    }

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/komik`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${session?.accessToken}`
        },
        body: JSON.stringify(payload)
      })

      const data = await res.json()
      if (res.ok && data.retcode === 0) {
        router.push("/admin/mangas")
        router.refresh()
      } else {
        alert(data.message || "Failed to create manga")
      }
    } catch (error) {
      console.error(error)
      alert("Error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/mangas">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Add New Manga</h1>
          <p className="text-muted-foreground mt-1">Create a new comic entry in the database.</p>
        </div>
      </div>

      <Card className="bg-background/60 backdrop-blur border-border/50">
        <CardHeader>
          <CardTitle>Manga Details</CardTitle>
          <CardDescription>Fill in the required information below.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Title *</label>
              <Input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Alternative Title</label>
              <Input value={formData.alternative_title} onChange={e => setFormData({...formData, alternative_title: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Cover Image URL *</label>
              <Input required placeholder="https://..." value={formData.cover_image_url} onChange={e => setFormData({...formData, cover_image_url: e.target.value})} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Release Year</label>
                <Input value={formData.release_year} onChange={e => setFormData({...formData, release_year: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <select 
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  value={formData.status} 
                  onChange={e => setFormData({...formData, status: Number(e.target.value)})}
                >
                  <option value={1} className="bg-background">Ongoing</option>
                  <option value={3} className="bg-background">Completed</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Textarea className="min-h-[100px]" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Genres (comma separated)</label>
              <Input placeholder="Action, Fantasy, Isekai" value={formData.genres} onChange={e => setFormData({...formData, genres: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Authors (comma separated)</label>
              <Input placeholder="Eiichiro Oda" value={formData.authors} onChange={e => setFormData({...formData, authors: e.target.value})} />
            </div>
            
            <div className="pt-4">
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? "Saving..." : "Save Manga"}
              </Button>
            </div>
          </CardContent>
        </form>
      </Card>
    </div>
  )
}
