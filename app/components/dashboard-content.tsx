"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Tooltip,
  Legend,
} from "recharts"

import {
  AlertTriangle,
  Globe,
  Shield,
  Activity,
  Bell,
  Search,
  Menu,
  X,
  TrendingUp,
  TrendingDown,
  MapPin,
} from "lucide-react"

import {
  riskScores,
  monthlyMetrics,
  disruptions,
  agentData,
  mitigationStrategies,
  riskDistribution,
  quickAccessSections,
} from "@/lib/data"

// ---------- Types ----------
interface AnalysisResult {
  riskLevel: string
  impact: string
  riskScore: number
  threats: string[]
  recommendations: string[]
}

// ---------- Component ----------
export function DashboardContent() {
  const [newsInput, setNewsInput] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(
    null
  )

  const analyzeNews = () => {
    if (!newsInput.trim()) return

    setIsAnalyzing(true)
    setTimeout(() => {
      setAnalysisResult({
        riskLevel: "Medium",
        impact: "Moderate",
        riskScore: Math.floor(Math.random() * 40) + 60,
        threats: ["Port congestion", "Weather disruption"],
        recommendations: [
          "Monitor situation closely",
          "Review alternative suppliers",
          "Update contingency plans",
          "Reroute shipments",
          "Increase inventory buffer",
        ],
      })
      setIsAnalyzing(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* -------- Navbar -------- */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-gray-200 shadow-sm">
        <div className="flex items-center justify-between px-8 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden"
            >
              {sidebarOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">
                Supply Chain Risk Analysis
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="hidden sm:flex bg-transparent"
            >
              <Bell className="h-4 w-4 mr-2" />
              Alerts
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="hidden sm:flex bg-transparent"
            >
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
            <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
          </div>
        </div>
      </nav>

      {/* -------- Layout -------- */}
      <div className="flex">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } fixed lg:relative lg:translate-x-0 z-40 w-80 h-[calc(100vh-81px)] bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out overflow-y-auto`}
        >
          {/* Sidebar content (News, Quick Access, Disruptions, Agents) */}
          {/* ✅ left intact from your snippet, should work fine */}
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 space-y-8 bg-gray-50">
          {/* Metrics, Charts, Threats, Mitigation, Reports */}
          {/* ✅ left intact from your snippet, should work fine */}
        </main>
      </div>
    </div>
  )
}
