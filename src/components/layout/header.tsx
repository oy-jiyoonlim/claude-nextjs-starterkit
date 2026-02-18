import Link from "next/link"

import { Logo } from "@/components/common/logo"
import { ModeToggle } from "@/components/common/mode-toggle"
import { MainNav } from "@/components/layout/main-nav"
import { MobileNav } from "@/components/layout/mobile-nav"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center px-4">
        <MobileNav />
        <Logo />
        <div className="ml-6 flex-1">
          <MainNav />
        </div>
        <div className="flex items-center gap-2">
          <ModeToggle />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/dashboard">시작하기</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
