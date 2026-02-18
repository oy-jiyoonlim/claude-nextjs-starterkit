import Link from "next/link"
import { Palette, Shield, Zap } from "lucide-react"

import { siteConfig } from "@/config/site"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

const features = [
  {
    title: "빠른 개발",
    description: "Next.js v15 + Turbopack으로 빠른 개발 환경을 제공합니다.",
    icon: Zap,
  },
  {
    title: "모던 UI",
    description: "Tailwind CSS v4와 shadcn/ui로 세련된 디자인을 구현합니다.",
    icon: Palette,
  },
  {
    title: "타입 안전",
    description: "TypeScript 기반으로 안정적인 코드를 작성할 수 있습니다.",
    icon: Shield,
  },
]

export default function HomePage() {
  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero 섹션 */}
        <section className="flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
            {siteConfig.name}
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            {siteConfig.description}
          </p>
          <div className="flex gap-3">
            <Button asChild size="lg">
              <Link href="/dashboard">시작하기</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/about">더 알아보기</Link>
            </Button>
          </div>
        </section>

        {/* 기능 소개 섹션 */}
        <section className="container mx-auto px-4 pb-24">
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <feature.icon className="mb-2 h-8 w-8 text-primary" />
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
