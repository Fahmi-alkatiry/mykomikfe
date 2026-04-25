"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AlignVerticalSpaceAround, RectangleHorizontal, ChevronLeft, ChevronRight } from "lucide-react"

export function ComicViewer({ images }: { images: string[] }) {
  const [viewMode, setViewMode] = useState<'vertical' | 'horizontal'>('vertical')
  const [currentPage, setCurrentPage] = useState(0)

  if (!images || images.length === 0) {
    return (
      <div className="flex items-center justify-center p-12 h-screen">
        <p className="text-zinc-500">No images available for this chapter.</p>
      </div>
    )
  }

  const nextImage = () => {
    if (currentPage < images.length - 1) setCurrentPage(p => p + 1)
  }

  const prevImage = () => {
    if (currentPage > 0) setCurrentPage(p => p - 1)
  }

  return (
    <div className="w-full flex flex-col items-center">
      {/* Control Bar */}
      <div className="w-full max-w-[800px] flex justify-end p-2 mb-2">
        <div className="flex items-center bg-zinc-900/80 rounded-md p-1 border border-zinc-800">
          <Button 
            variant={viewMode === 'vertical' ? 'secondary' : 'ghost'} 
            size="sm" 
            className={`h-8 px-3 ${viewMode === 'vertical' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'}`}
            onClick={() => setViewMode('vertical')}
            title="Webtoon Mode (Vertical)"
          >
            <AlignVerticalSpaceAround className="w-4 h-4 mr-2" />
            Vertical
          </Button>
          <Button 
            variant={viewMode === 'horizontal' ? 'secondary' : 'ghost'} 
            size="sm" 
            className={`h-8 px-3 ${viewMode === 'horizontal' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'}`}
            onClick={() => {
              setViewMode('horizontal')
              setCurrentPage(0)
            }}
            title="Single Page Mode (Horizontal)"
          >
            <RectangleHorizontal className="w-4 h-4 mr-2" />
            Horizontal
          </Button>
        </div>
      </div>

      {/* Reader Area */}
      <div className="w-full max-w-[800px] bg-black/20 min-h-[60vh] relative flex flex-col items-center">
        {viewMode === 'vertical' ? (
          // Vertical Mode (Webtoon)
          <div className="flex flex-col w-full selection:bg-none">
            {images.map((src, index) => (
              <div key={index} className="relative w-full">
                 <img
                  src={src}
                  alt={`Page ${index + 1}`}
                  className="w-full object-contain block"
                  loading={index < 3 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>
        ) : (
          // Horizontal Mode (Single Page)
          <div className="relative w-full flex flex-col items-center justify-center selection:bg-none group">
            <img
              src={images[currentPage]}
              alt={`Page ${currentPage + 1}`}
              className="w-full max-h-[90vh] object-contain block transition-opacity duration-300"
            />
            
            {/* Overlay Navigation Buttons */}
            <div className="absolute inset-0 flex justify-between items-center px-4 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <Button 
                variant="secondary" 
                size="icon" 
                className="h-12 w-12 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border-zinc-700 pointer-events-auto"
                onClick={prevImage}
                disabled={currentPage === 0}
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>
              <Button 
                variant="secondary" 
                size="icon" 
                className="h-12 w-12 rounded-full bg-zinc-900/80 hover:bg-zinc-800 border-zinc-700 pointer-events-auto"
                onClick={nextImage}
                disabled={currentPage === images.length - 1}
              >
                <ChevronRight className="w-6 h-6" />
              </Button>
            </div>

            {/* Page Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-zinc-900/90 text-zinc-300 text-xs px-3 py-1.5 rounded-full border border-zinc-800 pointer-events-none shadow-lg">
              Page {currentPage + 1} / {images.length}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
