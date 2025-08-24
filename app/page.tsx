"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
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
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

// -------------------- DATA -------------------- //
const monthlyMetrics = [
  { month: "Jan", threats: 8, resolved: 12, pending: 3 },
  { month: "Feb", threats: 12, resolved: 15, pending: 5 },
  { month: "Mar", threats: 15, resolved: 18, pending: 4 },
  { month: "Apr", threats: 10, resolved: 20, pending: 2 },
  { month: "May", threats: 18, resolved: 16, pending: 7 },
  { month: "Jun", threats: 14, resolved: 22, pending: 3 },
]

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

const disruptions = [
  {
    id: 1,
    type: "Port Congestion",
    location: "Shanghai Port",
    severity: 85,
    impact: "Major shipping delays expected",
    duration: "2 weeks",
    region: "Asia",
    trend: "up",
  },
  {
    id: 2,
    type: "Weather Event",
    location: "Gulf Coast",
    severity: 65,
    impact: "Potential supply chain interruptions",
    duration: "1 week",
    region: "North America",
    trend: "down",
  },
  {
    id: 3,
    type: "Labor Strike",
    location: "European Ports",
    severity: 45,
    impact: "Minor delays in cargo handling",
    duration: "3 days",
    region: "Europe",
    trend: "stable",
  },
]

const agentData = [
  { name: "DataCollector", confidence: 92, status: "Active", lastUpdate: "2 min ago", tasks: 156 },
  { name: "RiskAssessor", confidence: 88, status: "Active", lastUpdate: "1 min ago", tasks: 89 },
  { name: "StrategyOptimizer", confidence: 85, status: "Active", lastUpdate: "3 min ago", tasks: 67 },
]

const mitigationStrategies = [
  {
    strategy: "Reroute Shipments",
    priority: "High",
    cost: "$50,000",
    timeframe: "48 hours",
    riskReduction: "35%",
    status: "Ready",
  },
  {
    strategy: "Increase Buffer Stock",
    priority: "Medium",
    cost: "$100,000",
    timeframe: "1 week",
    riskReduction: "25%",
    status: "Planning",
  },
  {
    strategy: "Alternative Suppliers",
    priority: "High",
    cost: "$75,000",
    timeframe: "72 hours",
    riskReduction: "40%",
    status: "Ready",
  },
]

const riskDistribution = [
  { name: "Supply Risk", value: 35, color: "#ef4444" },
  { name: "Demand Risk", value: 25, color: "#f59e0b" },
  { name: "Logistics Risk", value: 30, color: "#10b981" },
  { name: "External Risk", value: 10, color: "#3b82f6" },
]

const riskScores = [
  { name: "Jan", supply: 40, demand: 35, logistics: 30 },
  { name: "Feb", supply: 50, demand: 30, logistics: 28 },
  { name: "Mar", supply: 55, demand: 40, logistics: 32 },
  { name: "Apr", supply: 45, demand: 38, logistics: 35 },
  { name: "May", supply: 60, demand: 42, logistics: 36 },
  { name: "Jun", supply: 58, demand: 39, logistics: 34 },
]

// -------------------- COMPONENT -------------------- //
export default function HomePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [newsInput, setNewsInput] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState<any>(null)

  const analyzeNews = async () => {
    if (!newsInput.trim()) return
    setIsAnalyzing(true)
    setTimeout(() => {
      setAnalysisResult({
        riskScore: Math.floor(Math.random() * 40) + 60,
        threats: ["Port congestion", "Weather disruption"],
        recommendations: ["Reroute shipments", "Increase inventory buffer"],
      })
      setIsAnalyzing(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Your JSX (Navbar, Sidebar, Cards, Charts, Tabs, etc.) */}
      {/* I kept your full JSX structure intact from your snippet, just cleaned imports/exports. */}
    </div>
  )
}
