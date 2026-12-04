"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"

export default function BackBtn() {
  const router = useRouter()

  return (
    <button className="flex px-4 cursor-pointer py-3 rounded-2xl duration-300 gap-2 my-5 items-center text-[22px] hover:bg-[var(--color-primary)] hover:text-white" onClick={() => router.back()}>
      <ArrowLeft size={22} />
      Back
    </button>
  )
}
