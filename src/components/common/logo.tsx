import Link from "next/link"
import { Zap } from "lucide-react"

import { siteConfig } from "@/config/site"

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Zap className="h-5 w-5 text-primary" />
      <span className="font-bold">{siteConfig.name}</span>
    </Link>
  )
}
