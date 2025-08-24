import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    Legend,
} from "recharts"

// Mock data
const riskTrendData = [
    { month: "Jan", score: 75 },
    { month: "Feb", score: 82 },
    { month: "Mar", score: 78 },
    { month: "Apr", score: 85 },
    { month: "May", score: 90 },
    { month: "Jun", score: 88 },
]

const vulnerabilityData = [
    { name: "Supplier Dependency", score: 85 },
    { name: "Geopolitical Risk", score: 65 },
    { name: "Transportation", score: 72 },
    { name: "Inventory Level", score: 58 },
]

export default async function AnalyticsPage() {
    const session = await auth()

    if (!session) {
        redirect("/login")
    }

    return (
        <div className="space-y-8 p-8">
            <h1 className="text-3xl font-bold">Analytics Dashboard</h1>

            <div className="grid gap-8 md:grid-cols-2">
                {/* Risk Score Trend */}
                <Card>
                    <CardHeader>
                        <CardTitle>Risk Score Trend</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={riskTrendData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="month" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Line
                                        type="monotone"
                                        dataKey="score"
                                        stroke="#2563eb"
                                        strokeWidth={2}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Vulnerability Assessment */}
                <Card>
                    <CardHeader>
                        <CardTitle>Vulnerability Assessment</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {vulnerabilityData.map((item) => (
                                <div key={item.name} className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span>{item.name}</span>
                                        <span className="font-medium">{item.score}%</span>
                                    </div>
                                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-primary"
                                            style={{ width: `${item.score}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
