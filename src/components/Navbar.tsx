import Link from "next/link"
import { Search, LogOut, User as UserIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import { ModeToggle } from "./mode-toggle"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { Button } from "@/components/ui/button"
import { LogoutButton } from "./LogoutButton"

export async function Navbar() {
  const session = await getServerSession(authOptions)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 max-w-screen-2xl items-center px-4">
        {/* Left: Logo */}
        <div className="mr-8 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="hidden font-bold sm:inline-block tracking-tight text-xl">
              KOMIK<span className="text-muted-foreground">AG</span>
            </span>
          </Link>
          {/* Middle: Navigation */}
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link
              href="/recommended"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Recommended
            </Link>
            <Link
              href="/latest"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Latest
            </Link>
            <Link
              href="/popular"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              Popular
            </Link>
          </nav>
        </div>

        {/* Mobile Nav Header */}
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <form action="/search" method="GET" className="w-full flex-1 md:w-auto md:flex-none relative h-9">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-muted-foreground" />
            </div>
            <Input
              type="search"
              name="name"
              placeholder="Search komik..."
              className="h-9 w-full rounded-md border border-input bg-transparent pl-9 pr-4 md:w-[300px] lg:w-[400px]"
            />
          </form>
          <ModeToggle />
          {session ? (
            <div className="flex items-center space-x-2">
              {session.user?.role === 'admin' && (
                <Link href="/admin">
                  <Button variant="ghost" size="sm" className="hidden sm:flex px-2 text-primary font-bold hover:bg-primary/10">
                    Admin Panel
                  </Button>
                </Link>
              )}
              <Link href="/bookmarks">
                <Button variant="ghost" size="sm" className="hidden sm:flex px-2 text-muted-foreground hover:text-foreground">
                  Bookmarks
                </Button>
              </Link>
              <div className="h-8 w-8 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center font-bold text-sm text-primary uppercase">
                {session.user?.name?.charAt(0) || <UserIcon className="w-4 h-4" />}
              </div>
              <LogoutButton />
            </div>
          ) : (
            <Link href="/login">
              <Button size="sm">Login</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
