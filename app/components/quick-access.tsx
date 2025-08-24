"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Activity,
  AlertTriangle,
  Bell,
  TrendingUp,
} from "lucide-react"

const quickAccessSections = [
  {
    title: "Dashboard Overview",
    description: "View your supply chain analytics and key metrics",
    href: "/dashboard",
    icon: Activity,
  },
  {
    title: "Analytics",
    description: "Detailed analysis and reporting tools",
    href: "/dashboard/analytics",
    icon: TrendingUp,
  },
  {
    title: "Alerts",
    description: "Monitor and manage supply chain alerts",
    href: "/dashboard/alerts",
    icon: Bell,
  },
  {
    title: "Risk Simulator",
    description: "Simulate and analyze potential supply chain risks",
    href: "/dashboard/simulator",
    icon: AlertTriangle,
  },
]

export function QuickAccess() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {quickAccessSections.map((section) => {
        const Icon = section.icon
        return (
          <Link href={section.href} key={section.href}>
            <Card className="hover:bg-accent/5 transition-colors cursor-pointer">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Icon className="h-5 w-5" />
                  <CardTitle className="text-lg">{section.title}</CardTitle>
                </div>
                <CardDescription className="mt-2">{section.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
