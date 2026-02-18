import { type NavItem } from "@/types/navigation"

export const mainNavItems: NavItem[] = [
  {
    title: "홈",
    href: "/",
  },
  {
    title: "소개",
    href: "/about",
  },
  {
    title: "대시보드",
    href: "/dashboard",
  },
]

export const footerNavItems: NavItem[] = [
  {
    title: "소개",
    href: "/about",
  },
  {
    title: "GitHub",
    href: "https://github.com",
    external: true,
  },
]
