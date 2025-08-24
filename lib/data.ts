import { LucideIcon, Activity, TrendingUp, Bell, AlertTriangle } from "lucide-react"

// Types
export interface RiskScore {
  name: string
  supply: number
  demand: number
  logistics: number
}

export interface MonthlyMetric {
  month: string
  threats: number
  resolved: number
  pending: number
}

export interface Disruption {
  id: number
  type: string
  location: string
  severity: number
  impact: string
  duration: string
  region: string
  trend: "up" | "down" | "stable"
}

export interface AgentData {
  name: string
  confidence: number
  status: string
  lastUpdate: string
  tasks: number
}

export interface MitigationStrategy {
  strategy: string
  priority: string
  cost: string
  timeframe: string
  riskReduction: string
  status: string
}

export interface RiskDistributionItem {
  name: string
  value: number
  color: string
}

export interface QuickAccessSection {
  title: string
  description: string
  href: string
  icon: LucideIcon
}

// Data
export const riskScores: RiskScore[] = [
  { name: "Jan", supply: 75, demand: 65, logistics: 80 },
  { name: "Feb", supply: 82, demand: 70, logistics: 75 },
  { name: "Mar", supply: 78, demand: 85, logistics: 90 },
  { name: "Apr", supply: 85, demand: 75, logistics: 85 },
  { name: "May", supply: 90, demand: 80, logistics: 95 },
  { name: "Jun", supply: 88, demand: 78, logistics: 88 },
]

export const monthlyMetrics: MonthlyMetric[] = [
  { month: "Jan", threats: 8, resolved: 12, pending: 3 },
  { month: "Feb", threats: 12, resolved: 15, pending: 5 },
  { month: "Mar", threats: 15, resolved: 18, pending: 4 },
  { month: "Apr", threats: 10, resolved: 20, pending: 2 },
  { month: "May", threats: 18, resolved: 16, pending: 7 },
  { month: "Jun", threats: 14, resolved: 22, pending: 3 },
]

export const disruptions: Disruption[] = [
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

export const agentData: AgentData[] = [
  { name: "DataCollector", confidence: 92, status: "Active", lastUpdate: "2 min ago", tasks: 156 },
  { name: "RiskAssessor", confidence: 88, status: "Active", lastUpdate: "1 min ago", tasks: 89 },
  { name: "StrategyOptimizer", confidence: 85, status: "Active", lastUpdate: "3 min ago", tasks: 67 },
]

export const mitigationStrategies: MitigationStrategy[] = [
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

export const riskDistribution: RiskDistributionItem[] = [
  { name: "Supply Risk", value: 35, color: "#ef4444" },
  { name: "Demand Risk", value: 25, color: "#f59e0b" },
  { name: "Logistics Risk", value: 30, color: "#10b981" },
  { name: "External Risk", value: 10, color: "#3b82f6" },
]

export const quickAccessSections: QuickAccessSection[] = [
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
