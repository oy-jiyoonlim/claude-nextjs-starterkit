import type { Metadata } from "next"
import { Activity, CreditCard, DollarSign, Users } from "lucide-react"

import { PageHeader } from "@/components/common/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "대시보드",
}

const stats = [
  { title: "총 수익", value: "₩45,231,890", icon: DollarSign, change: "+20.1%" },
  { title: "구독자", value: "2,350", icon: Users, change: "+180" },
  { title: "매출", value: "₩12,234,000", icon: CreditCard, change: "+19%" },
  { title: "활성 사용자", value: "573", icon: Activity, change: "+201" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="대시보드" description="서비스 현황을 확인하세요." />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">전월 대비 {stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
