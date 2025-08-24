import { Metadata } from "next"
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
    title: "Dashboard",
    description: "Supply Chain Risk Management Dashboard",
}

export default async function DashboardPage() {
    const session = await auth()

    if (!session) {
        redirect("/login")
    }

    return (
        <div className="flex h-[calc(100vh-4rem)]">
            {/* Map View */}
            <div className="flex-1 relative">
                {/* Map component will be added here */}
            </div>

            {/* Risk Details Sidebar */}
            <div className="w-96 border-l bg-background p-4 overflow-auto">
                <h2 className="text-xl font-bold mb-4">Risk Events</h2>
                <div className="space-y-4">
                    {[
                        {
                            id: 1,
                            type: "Natural Disaster",
                            location: "Shanghai, China",
                            impact: "High",
                            coordinates: [121.4737, 31.2304],
                        },
                        {
                            id: 2,
                            type: "Political Unrest",
                            location: "Cairo, Egypt",
                            impact: "Medium",
                            coordinates: [31.2357, 30.0444],
                        },
                    ].map((risk) => (
                        <Card key={risk.id} className="p-4">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="font-semibold">{risk.type}</h3>
                                <Badge variant={risk.impact === "High" ? "destructive" : "default"}>
                                    {risk.impact}
                                </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{risk.location}</p>
                            <Button size="sm" variant="outline" className="w-full">
                                View Details
                            </Button>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    )
}
}
