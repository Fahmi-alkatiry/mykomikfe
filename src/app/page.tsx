import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import { fetchFromAPI } from "@/lib/api"

export default async function Home() {
  // Fetch data secara parallel
  const [recommendedRes, latestRes, popularRes] = await Promise.all([
    fetchFromAPI('/komik/recommended?type=manga&limit=10', { next: { revalidate: 300 } }),
    fetchFromAPI('/komik/latest?limit=12', { next: { revalidate: 300 } }),
    fetchFromAPI('/komik/popular?limit=10', { next: { revalidate: 3600 } }),
  ])

  const recommendedMangas = recommendedRes?.data || []
  const latestUpdates = latestRes?.data || []
  
  // Ambil komik pertama dari recommended sebagai Featured Manga, jika kosong, gunakan fallback
  const featuredManga = recommendedMangas.length > 0 ? recommendedMangas[0] : null

  return (
    <div className="container mx-auto px-4 py-8 max-w-screen-2xl">
      {/* Hero Section */}
      {featuredManga ? (
        <section className="relative mb-16 overflow-hidden rounded-3xl bg-zinc-900">
          <div 
            className="absolute inset-0 z-0 opacity-30 blur-2xl"
            style={{ 
              backgroundImage: `url(${featuredManga.cover_image_url || 'https://via.placeholder.com/400x600'})`, 
              backgroundSize: 'cover', 
              backgroundPosition: 'center' 
            }}
          />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 p-8 md:p-12 h-full lg:min-h-[400px]">
            <div className="flex-shrink-0 relative w-[200px] h-[300px] md:w-[240px] md:h-[360px] rounded-xl overflow-hidden shadow-2xl border border-white/10">
              <Image 
                src={featuredManga.cover_image_url || 'https://via.placeholder.com/400x600'} 
                alt={featuredManga.title}
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col text-white space-y-4 max-w-2xl">
              <div className="flex flex-wrap gap-2">
                {featuredManga.genres?.map((g: any) => (
                  <Badge key={g.id || g.name} variant="secondary" className="bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm border-none">
                    {g.name}
                  </Badge>
                ))}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{featuredManga.title}</h1>
              {/* <p className="text-white/80 font-medium">{featuredManga.author}</p> */}
              <p className="text-white/70 line-clamp-3 md:line-clamp-4 leading-relaxed">
                {featuredManga.description || 'No synopsis available.'}
              </p>
              <div className="flex items-center gap-4 pt-2">
                <Link href={`/detail/${featuredManga.manga_id}`}>
                  <Badge className="bg-white text-black hover:bg-white/90 px-6 py-2 text-sm font-semibold rounded-full">
                    Read Now
                  </Badge>
                </Link>
                <div className="flex items-center gap-1.5 text-yellow-400 font-semibold">
                  <Star className="w-5 h-5 fill-current" />
                  <span>{featuredManga.rating || 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="mb-16 p-12 text-center rounded-3xl bg-zinc-900 text-white">
          <h2 className="text-2xl font-bold">No Featured Manga Found</h2>
          <p className="text-zinc-400 mt-2">Make sure your database has data.</p>
        </section>
      )}

      {/* Recommended Section */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold tracking-tight mb-6">Recommended for You</h2>
        {recommendedMangas.length > 0 ? (
          <div className="flex overflow-x-auto pb-6 -mx-4 px-4 sm:mx-0 sm:px-0 gap-6 snap-x hide-scrollbar">
            {recommendedMangas.map((manga: any) => (
              <Link key={manga.manga_id} href={`/detail/${manga.manga_id}`} className="snap-start group w-[160px] sm:w-[200px] flex-shrink-0">
                <div className="relative aspect-[2/3] rounded-xl overflow-hidden mb-3 border border-border/50">
                  <Image 
                    src={manga.cover_image_url || 'https://via.placeholder.com/300x450'} 
                    alt={manga.title} 
                    fill 
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="font-semibold line-clamp-1 group-hover:text-primary transition-colors">{manga.title}</h3>
                <p className="text-sm text-muted-foreground mt-1 uppercase text-[10px] tracking-wider font-semibold">{manga.format}</p>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No recommendations available at the moment.</p>
        )}
      </section>

      {/* Latest Updates Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold tracking-tight">Latest Updates</h2>
          <Link href="/latest" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            View All
          </Link>
        </div>
        {latestUpdates.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
            {latestUpdates.map((manga: any) => (
              <Card key={manga.manga_id} className="overflow-hidden group border-border/50 bg-background hover:border-border/80 transition-colors h-full flex flex-col cursor-pointer">
                <Link href={`/detail/${manga.manga_id}`} className="flex flex-col h-full">
                  <div className="relative aspect-[2/3] overflow-hidden">
                    <Image 
                      src={manga.cover_image_url || 'https://via.placeholder.com/300x450'} 
                      alt={manga.title} 
                      fill 
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute top-2 right-2">
                      <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm pointer-events-none text-xs px-2 py-0.5 shadow-sm uppercase font-bold text-[9px]">
                        {manga.type || manga.format || 'NEW'}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-3 sm:p-4 flex flex-col gap-1 flex-1">
                    <h3 className="font-semibold text-sm sm:text-base line-clamp-2 leading-tight group-hover:text-primary transition-colors">{manga.title}</h3>
                    {/* Additional info can be placed here */}
                  </CardContent>
                </Link>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No recent updates found.</p>
        )}
      </section>
    </div>
  )
}
