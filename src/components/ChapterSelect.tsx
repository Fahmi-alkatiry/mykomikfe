"use client"

import { useRouter } from "next/navigation"

interface Chapter {
  chapter_id: string;
  chapter_number: number;
}

interface Props {
  chapters: Chapter[];
  currentChapterId: string;
}

export function ChapterSelect({ chapters, currentChapterId }: Props) {
  const router = useRouter()

  const formatChapterName = (num: number) => {
    return Number.isInteger(num) ? `Chapter ${num}` : `Chapter ${num}`
  }

  return (
    <div className="relative text-center self-center w-[160px] sm:w-[220px]">
      <select
        value={currentChapterId}
        onChange={(e) => {
          if (e.target.value !== currentChapterId) {
            router.push(`/read/${e.target.value}`)
          }
        }}
        className="w-full appearance-none bg-zinc-900 border border-zinc-800 text-white rounded-md pl-3 pr-8 py-1.5 text-sm sm:text-base font-semibold truncate outline-none focus:ring-1 focus:ring-primary focus:border-primary cursor-pointer hover:bg-zinc-800"
      >
        {chapters.map((ch) => (
          <option key={ch.chapter_id} value={ch.chapter_id}>
            {formatChapterName(ch.chapter_number)}
          </option>
        ))}
      </select>
      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
        <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  )
}
