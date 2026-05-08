import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Database, Users, LibraryBig, Eye } from "lucide-react"

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions)

  let stats = {
    totalMangas: 0,
    totalChapters: 0,
    totalUsers: 0,
    totalViews: 0
  }

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/stats`, {
      headers: { "Authorization": `Bearer ${session?.accessToken}` },
      cache: 'no-store'
    })
    const data = await res.json()
    if (data.retcode === 0) {
      stats = data.data
    }
  } catch (error) {
    console.error("Failed to fetch admin stats:", error)
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome back, {session?.user?.name || 'Admin'}!</h1>
        <p className="text-muted-foreground">Here's a live overview of your platform statistics.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-background/60 backdrop-blur border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Mangas</CardTitle>
            <LibraryBig className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalMangas} Series</div>
            <p className="text-xs text-muted-foreground mt-1">
              Active in catalog
            </p>
          </CardContent>
        </Card>

        <Card className="bg-background/60 backdrop-blur border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Chapters</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalChapters} Chapters</div>
            <p className="text-xs text-muted-foreground mt-1">
              Uploaded across all mangas
            </p>
          </CardContent>
        </Card>

        <Card className="bg-background/60 backdrop-blur border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Platform Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalViews} Views</div>
            <p className="text-xs text-muted-foreground mt-1">
              Total manga reads
            </p>
          </CardContent>
        </Card>

        <Card className="bg-background/60 backdrop-blur border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Registered Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUsers} Members</div>
            <p className="text-xs text-muted-foreground mt-1">
              Including admins
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

