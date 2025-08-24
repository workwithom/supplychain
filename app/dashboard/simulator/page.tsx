"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"

const scenarios = [
    {
        id: "port-disruption",
        name: "Port Disruption",
        description: "Simulate a major port closure and its impact on supply routes",
        defaultSeverity: 70,
    },
    {
        id: "natural-disaster",
        name: "Natural Disaster",
        description: "Assess the impact of a natural disaster on manufacturing facilities",
        defaultSeverity: 85,
    },
    {
        id: "political-event",
        name: "Political Event",
        description: "Evaluate supply chain resilience during political instability",
        defaultSeverity: 60,
    },
]

export default function SimulatorPage() {
    const [selectedScenario, setSelectedScenario] = useState(scenarios[0])
    const [severity, setSeverity] = useState(selectedScenario.defaultSeverity)
    const [isSimulating, setIsSimulating] = useState(false)
    const [results, setResults] = useState(null)

    const runSimulation = () => {
        setIsSimulating(true)
        // Simulate API call delay
        setTimeout(() => {
            setResults({
                impactScore: Math.round(severity * 0.8),
                affectedRoutes: Math.round(severity / 10),
                estimatedLoss: Math.round(severity * 1000),
                recoveryTime: Math.round(severity / 5),
            })
            setIsSimulating(false)
        }, 2000)
    }

    return (
        <div className="space-y-8 p-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Scenario Simulator</h1>
                <Button
                    onClick={runSimulation}
                    disabled={isSimulating}
                >
                    {isSimulating ? "Simulating..." : "Run Simulation"}
                </Button>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Simulation Parameters</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Scenario Type</label>
                            <Select
                                value={selectedScenario.id}
                                onValueChange={(value) => {
                                    const scenario = scenarios.find((s) => s.id === value)
                                    setSelectedScenario(scenario)
                                    setSeverity(scenario.defaultSeverity)
                                }}
                            >
                                <SelectTrigger>
                                    <SelectValue>{selectedScenario.name}</SelectValue>
                                </SelectTrigger>
                                <SelectContent>
                                    {scenarios.map((scenario) => (
                                        <SelectItem key={scenario.id} value={scenario.id}>
                                            {scenario.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <p className="text-sm text-muted-foreground">
                                {selectedScenario.description}
                            </p>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Impact Severity</label>
                            <Slider
                                value={[severity]}
                                onValueChange={(value) => setSeverity(value[0])}
                                min={0}
                                max={100}
                                step={1}
                            />
                            <div className="flex justify-between text-sm text-muted-foreground">
                                <span>Low Impact</span>
                                <span>High Impact</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {results && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Simulation Results</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <p className="text-sm text-muted-foreground">Impact Score</p>
                                    <p className="text-2xl font-bold">{results.impactScore}</p>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-sm text-muted-foreground">Affected Routes</p>
                                    <p className="text-2xl font-bold">{results.affectedRoutes}</p>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-sm text-muted-foreground">Estimated Loss</p>
                                    <p className="text-2xl font-bold">${results.estimatedLoss}k</p>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-sm text-muted-foreground">Recovery Time</p>
                                    <p className="text-2xl font-bold">{results.recoveryTime} days</p>
                                </div>
                            </div>

                            <div>
                                <p className="text-sm font-medium mb-2">Risk Level</p>
                                <Badge
                                    variant={results.impactScore > 70 ? "destructive" : "default"}
                                >
                                    {results.impactScore > 70 ? "High Risk" : "Moderate Risk"}
                                </Badge>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    )
}
