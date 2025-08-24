"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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

const riskScores = [
  { name: "Jan", supply: 75, demand: 65, logistics: 80 },
  { name: "Feb", supply: 82, demand: 70, logistics: 75 },
  { name: "Mar", supply: 78, demand: 85, logistics: 90 },
  { name: "Apr", supply: 85, demand: 75, logistics: 85 },
  { name: "May", supply: 90, demand: 80, logistics: 95 },
  { name: "Jun", supply: 88, demand: 78, logistics: 88 },
]

const monthlyMetrics = [
  { month: "Jan", threats: 8, resolved: 12, pending: 3 },
  { month: "Feb", threats: 12, resolved: 15, pending: 5 },
  { month: "Mar", threats: 15, resolved: 18, pending: 4 },
  { month: "Apr", threats: 10, resolved: 20, pending: 2 },
  { month: "May", threats: 18, resolved: 16, pending: 7 },
  { month: "Jun", threats: 14, resolved: 22, pending: 3 },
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

export default function SupplyChainDashboard() {
  const [newsInput, setNewsInput] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [analysisResult, setAnalysisResult] = useState<any>(null)

  const analyzeNews = async () => {
    if (!newsInput.trim()) return

    setIsAnalyzing(true)
    // Simulate API call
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
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-gray-200 shadow-sm">
        <div className="flex items-center justify-between px-8 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden">
              {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Supply Chain Risk Analysis</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="hidden sm:flex bg-transparent">
              <Bell className="h-4 w-4 mr-2" />
              Alerts
            </Button>
            <Button variant="outline" size="sm" className="hidden sm:flex bg-transparent">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
            <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
          </div>
        </div>
      </nav>

      <div className="flex">
        <aside
          className={`${sidebarOpen ? "translate-x-0" : "-translate-x-full"} fixed lg:relative lg:translate-x-0 z-40 w-80 h-[calc(100vh-81px)] bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out overflow-y-auto`}
        >
          <div className="p-6 space-y-8">
            {/* News Analysis Section */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">News Analysis</h3>
              <Card className="shadow-sm border-gray-200">
                <CardContent className="p-6 space-y-4">
                  <Textarea
                    placeholder="Enter news article or event description..."
                    value={newsInput}
                    onChange={(e) => setNewsInput(e.target.value)}
                    className="min-h-[120px] border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                  />
                  <Button
                    onClick={analyzeNews}
                    disabled={isAnalyzing || !newsInput.trim()}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                  >
                    {isAnalyzing ? "Analyzing..." : "Analyze Risk"}
                  </Button>
                  {analysisResult && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                      <div className="text-sm font-medium text-gray-700 mb-2">Analysis Result</div>
                      <div className="text-2xl font-bold text-red-600 mb-2">Risk Score: {analysisResult.riskScore}</div>
                      <div className="text-xs text-gray-600">Threats: {analysisResult.threats.join(", ")}</div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Active Disruptions */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Active Disruptions</h3>
              <div className="space-y-3">
                {disruptions.map((disruption) => (
                  <Card key={disruption.id} className="shadow-sm border-gray-200 hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-medium text-gray-900">{disruption.type}</span>
                        <div className="flex items-center gap-2">
                          {disruption.trend === "up" && <TrendingUp className="h-3 w-3 text-red-500" />}
                          {disruption.trend === "down" && <TrendingDown className="h-3 w-3 text-green-500" />}
                          <Badge
                            variant={
                              disruption.severity > 70
                                ? "destructive"
                                : disruption.severity > 50
                                  ? "default"
                                  : "secondary"
                            }
                            className="text-xs"
                          >
                            {disruption.severity}%
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-600 mb-2">
                        <MapPin className="h-3 w-3" />
                        {disruption.location}
                      </div>
                      <div className="text-sm text-gray-700 mb-3">{disruption.impact}</div>
                      <div className="flex justify-between items-center text-xs text-gray-500">
                        <span>Duration: {disruption.duration}</span>
                        <span>{disruption.region}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Multi-Agent Status */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Agent Status</h3>
              <div className="space-y-3">
                {agentData.map((agent) => (
                  <Card key={agent.name} className="shadow-sm border-gray-200">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <div className="font-medium text-gray-900">{agent.name}</div>
                          <div className="text-xs text-gray-500">{agent.lastUpdate}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-semibold text-gray-900">{agent.confidence}%</div>
                          <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">
                            {agent.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-600">
                        <span>Tasks completed: {agent.tasks}</span>
                        <Progress value={agent.confidence} className="w-16 h-1" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <main className="flex-1 p-8 space-y-8 bg-gray-50">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="shadow-sm border-gray-200 bg-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Overall Risk Score</p>
                    <p className="text-3xl font-bold text-red-600 mt-1">78</p>
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      +5% from last week
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="h-6 w-6 text-red-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-gray-200 bg-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Active Threats</p>
                    <p className="text-3xl font-bold text-blue-600 mt-1">12</p>
                    <p className="text-xs text-green-500 mt-1 flex items-center gap-1">
                      <TrendingDown className="h-3 w-3" />
                      -2 from yesterday
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Shield className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-gray-200 bg-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Regions Monitored</p>
                    <p className="text-3xl font-bold text-green-600 mt-1">24</p>
                    <p className="text-xs text-gray-500 mt-1">Global coverage</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Globe className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-gray-200 bg-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">System Health</p>
                    <p className="text-3xl font-bold text-green-600 mt-1">98%</p>
                    <p className="text-xs text-green-500 mt-1">All systems operational</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Activity className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="shadow-sm border-gray-200 bg-white">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-gray-900">Risk Trends</CardTitle>
                <CardDescription className="text-gray-600">Monthly risk assessment across categories</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={riskScores} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="name" stroke="#666" fontSize={12} />
                      <YAxis stroke="#666" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                        }}
                      />
                      <Legend />
                      <Line type="monotone" dataKey="supply" stroke="#ef4444" strokeWidth={2} name="Supply Risk" />
                      <Line type="monotone" dataKey="demand" stroke="#f59e0b" strokeWidth={2} name="Demand Risk" />
                      <Line
                        type="monotone"
                        dataKey="logistics"
                        stroke="#10b981"
                        strokeWidth={2}
                        name="Logistics Risk"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-gray-200 bg-white">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-semibold text-gray-900">Risk Distribution</CardTitle>
                <CardDescription className="text-gray-600">Current risk breakdown by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={riskDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {riskDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-6">
                  {riskDistribution.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm text-gray-700">
                        {item.name}: {item.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="shadow-sm border-gray-200 bg-white">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg font-semibold text-gray-900">Monthly Threat Analysis</CardTitle>
              <CardDescription className="text-gray-600">
                Threats detected, resolved, and pending by month
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyMetrics} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" stroke="#666" fontSize={12} />
                    <YAxis stroke="#666" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="threats" fill="#ef4444" name="New Threats" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="resolved" fill="#10b981" name="Resolved" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="pending" fill="#f59e0b" name="Pending" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-gray-200 bg-white">
            <CardHeader className="pb-6">
              <CardTitle className="text-lg font-semibold text-gray-900">Recommended Mitigation Strategies</CardTitle>
              <CardDescription className="text-gray-600">
                AI-generated recommendations based on current risk assessment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {mitigationStrategies.map((strategy, index) => (
                  <Card key={index} className="border-l-4 border-l-blue-500 shadow-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-gray-900">{strategy.strategy}</h4>
                        <Badge variant={strategy.priority === "High" ? "destructive" : "default"} className="text-xs">
                          {strategy.priority}
                        </Badge>
                      </div>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Cost:</span>
                          <span className="font-medium text-gray-900">{strategy.cost}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Timeframe:</span>
                          <span className="font-medium text-gray-900">{strategy.timeframe}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Risk Reduction:</span>
                          <span className="font-medium text-green-600">{strategy.riskReduction}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Status:</span>
                          <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-800">
                            {strategy.status}
                          </Badge>
                        </div>
                      </div>
                      <Button size="sm" className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                        Implement Strategy
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-gray-200 bg-white">
            <CardHeader className="pb-6">
              <CardTitle className="text-lg font-semibold text-gray-900">Detailed Analysis & Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-gray-100">
                  <TabsTrigger value="overview" className="data-[state=active]:bg-white">
                    Overview
                  </TabsTrigger>
                  <TabsTrigger value="scenarios" className="data-[state=active]:bg-white">
                    Scenarios
                  </TabsTrigger>
                  <TabsTrigger value="reports" className="data-[state=active]:bg-white">
                    Reports
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="space-y-6 mt-6">
                  <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Current Risk Assessment</h4>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      Based on real-time data analysis, the supply chain is experiencing elevated risk levels due to
                      port congestion in Shanghai and weather disruptions in the Gulf Coast. Immediate action is
                      recommended to mitigate potential impacts on delivery schedules and inventory levels.
                    </p>
                  </div>
                  <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Recommendations</h4>
                    <ul className="text-sm text-gray-700 space-y-2">
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        Activate alternative shipping routes through European ports
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        Increase safety stock levels for critical components by 25%
                      </li>
                      <li className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        Engage backup suppliers in Southeast Asia for immediate sourcing
                      </li>
                    </ul>
                  </div>
                </TabsContent>
                <TabsContent value="scenarios" className="space-y-6 mt-6">
                  <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Worst Case Scenario</h4>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      Extended port closure (2+ weeks) could result in 40% reduction in supply capacity, leading to
                      potential stockouts and delivery delays of 3-4 weeks.
                    </p>
                  </div>
                  <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">Best Case Scenario</h4>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      Quick resolution within 48 hours with minimal impact on operations, maintaining current delivery
                      schedules with slight cost increase.
                    </p>
                  </div>
                </TabsContent>
                <TabsContent value="reports" className="space-y-6 mt-6">
                  <div className="flex justify-between items-center">
                    <h4 className="font-semibold text-gray-900">Export Options</h4>
                    <div className="flex gap-3">
                      <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
                        Export PDF
                      </Button>
                      <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
                        Export Excel
                      </Button>
                      <Button variant="outline" size="sm" className="border-gray-300 bg-transparent">
                        Export CSV
                      </Button>
                    </div>
                  </div>
                  <div className="p-6 bg-gray-50 border border-gray-200 rounded-lg">
                    <p className="text-sm text-gray-700 leading-relaxed">
                      Generate comprehensive reports including risk assessments, mitigation strategies, and performance
                      metrics for stakeholder review and compliance documentation.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
