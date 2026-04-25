import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { fetchFromAPI } from "@/lib/api"
import { ChevronLeft, ChevronRight, ThumbsUp } from "lucide-react"

export default async function RecommendedPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const resolvedParams = await searchParams
  const page = Number(resolvedParams.page) || 1
  const type = (resolvedParams.type as string) || "manga" // Harus antara: manga, manhwa, manhua
  const limit = 36

  const res = await fetchFromAPI(`/komik/recommended?type=${type}&page=${page}&limit=${limit}`, { 
    next: { revalidate: 600 } 
  })

  const mangas = res?.data || []
  
  const hasNextPage = mangas.length === limit

  const typesTabs = [
    { label: "Manga", value: "manga" },
    { label: "Manhwa", value: "manhwa" },
    { label: "Manhua", value: "manhua" },
  ]

  return (
    <div className="container mx-auto px-4 py-8 max-w-screen-2xl min-h-screen">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4 border-b border-border/50 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight inline-flex items-center gap-2">
            Recommended
            <ThumbsUp className="text-blue-500 w-6 h-6" />
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">Our hand-picked selections just for you.</p>
        </div>
        
        {/* Type Filter Tabs */}
        <div className="flex items-center p-1 bg-muted rounded-lg shadow-inner w-full sm:w-auto overflow-x-auto hide-scrollbar">
          {typesTabs.map((tab) => (
            <Link
              key={tab.value}
              href={`/recommended?type=${tab.value}`}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                type === tab.value 
                  ? "bg-background text-foreground shadow-sm" 
                  : "text-muted-foreground hover:text-foreground hover:bg-muted-foreground/10"
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </div>

      {mangas.length > 0 ? (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6 mb-12">
            {mangas.map((manga: any) => (
              <Card key={manga.manga_id} className="overflow-hidden group border-border/50 bg-background hover:border-border/80 transition-colors h-full flex flex-col cursor-pointer">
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
                       <Badge variant="secondary" className="bg-background/90 text-primary backdrop-blur-sm pointer-events-none text-xs px-2 py-0.5 shadow-sm font-bold uppercase text-[9px]">
                        ★ HIGHLY RATED
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-3 sm:p-4 flex flex-col gap-1 flex-1">
                    <h3 className="font-semibold text-sm sm:text-base line-clamp-2 leading-tight group-hover:text-primary transition-colors">{manga.title}</h3>
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
          
          {/* Pagination */}
          <div className="flex items-center justify-center gap-4 border-t border-border/50 pt-8">
            {page > 1 ? (
              <Link href={`/recommended?type=${type}&page=${page - 1}`} className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Previous Page
              </Link>
            ) : (
              <span className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium h-9 px-4 py-2 opacity-50 border border-input bg-background cursor-not-allowed">
                <ChevronLeft className="mr-2 h-4 w-4" />
                Previous Page
              </span>
            )}
            
            <span className="text-sm font-medium text-muted-foreground bg-muted px-4 py-2 rounded-md">
              Page {page}
            </span>

            {hasNextPage ? (
              <Link href={`/recommended?type=${type}&page=${page + 1}`} className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">
                Next Page
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            ) : (
              <span className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium h-9 px-4 py-2 opacity-50 border border-input bg-background cursor-not-allowed">
                Next Page
                <ChevronRight className="ml-2 h-4 w-4" />
              </span>
            )}
          </div>
        </>
      ) : (
        <div className="text-center py-20 border border-dashed rounded-xl border-border">
          <h3 className="text-lg font-semibold mb-2">No recommended {type} found</h3>
          <p className="text-muted-foreground">It seems we haven't picked anything yet.</p>
        </div>
      )}
    </div>
  )
}
