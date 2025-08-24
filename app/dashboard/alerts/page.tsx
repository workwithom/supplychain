"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
    AlertTriangle,
    AlertCircle,
    Info,
    CheckCircle2,
    Clock,
} from "lucide-react"

type Alert = {
    id: string
    title: string
    description: string
    timestamp: string
    severity: "critical" | "high" | "medium" | "low"
    status: "new" | "investigating" | "resolved"
}

const mockAlerts: Alert[] = [
    {
        id: "1",
        title: "Port Congestion Alert",
        description: "Severe congestion reported at Port of Los Angeles, causing significant delays",
        timestamp: "10 minutes ago",
        severity: "critical",
        status: "new",
    },
    {
        id: "2",
        title: "Weather Warning",
        description: "Tropical storm approaching Southeast Asia manufacturing hubs",
        timestamp: "1 hour ago",
        severity: "high",
        status: "investigating",
    },
    {
        id: "3",
        title: "Supplier Risk Alert",
        description: "Key supplier reporting production delays due to component shortage",
        timestamp: "2 hours ago",
        severity: "medium",
        status: "resolved",
    },
]

const severityConfig = {
    critical: { color: "destructive", icon: AlertTriangle },
    high: { color: "destructive", icon: AlertCircle },
    medium: { color: "default", icon: Info },
    low: { color: "default", icon: Info },
}

const statusConfig = {
    new: { label: "New", color: "destructive" },
    investigating: { label: "Investigating", color: "default" },
    resolved: { label: "Resolved", color: "default" },
}

export default function AlertsPage() {
    const [alerts, setAlerts] = useState<Alert[]>(mockAlerts)

    return (
        <div className="space-y-8 p-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Alerts</h1>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                        <Clock className="h-4 w-4 mr-2" />
                        Last 24 hours
                    </Button>
                    <Button size="sm">Clear All</Button>
                </div>
            </div>

            <div className="space-y-4">
                {alerts.map((alert) => {
                    const SeverityIcon = severityConfig[alert.severity].icon
                    return (
                        <Card key={alert.id}>
                            <CardContent className="flex items-start gap-4 p-4">
                                <div className="mt-1">
                                    <SeverityIcon className="h-5 w-5 text-destructive" />
                                </div>
                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-semibold">{alert.title}</h3>
                                        <Badge variant={statusConfig[alert.status].color as any}>
                                            {statusConfig[alert.status].label}
                                        </Badge>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        {alert.description}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {alert.timestamp}
                                    </p>
                                </div>
                                <Button variant="outline" size="sm">
                                    View Details
                                </Button>
                            </CardContent>
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}
