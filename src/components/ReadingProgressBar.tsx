"use client"

import { useEffect, useState } from "react"

export function ReadingProgressBar() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0
      setScrollProgress(progress)
    }

    // Attach listener
    window.addEventListener("scroll", handleScroll, { passive: true })
    
    // Inisialisasi awal
    handleScroll()
    
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-zinc-900 z-[60]">
      <div 
        className="h-full bg-white transition-all duration-150 ease-out" 
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  )
}
