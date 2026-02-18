import type { Metadata } from "next"

import { siteConfig } from "@/config/site"
import { PageHeader } from "@/components/common/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "소개",
  description: `${siteConfig.name}에 대해 알아보세요.`,
}

const techStack = [
  "Next.js v15",
  "React 19",
  "TypeScript",
  "Tailwind CSS v4",
  "shadcn/ui",
  "next-themes",
  "lucide-react",
]

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <PageHeader
        title="소개"
        description="이 프로젝트에 대해 알아보세요."
      />

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>프로젝트 소개</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            <p>
              {siteConfig.name}은 빠른 앱 개발을 위한 스타터킷입니다.
              최신 기술 스택과 모범 사례를 적용하여 생산성을 극대화합니다.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>기술 스택</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {techStack.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
