import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    Globe,
    BarChart2,
    AlertTriangle,
    Bell,
    Settings,
    LogOut,
} from "lucide-react"

const sidebarLinks = [
    {
        title: "Risk Map",
        icon: Globe,
        href: "/dashboard",
    },
    {
        title: "Analytics",
        icon: BarChart2,
        href: "/dashboard/analytics",
    },
    {
        title: "Scenario Simulator",
        icon: AlertTriangle,
        href: "/dashboard/simulator",
    },
    {
        title: "Alerts",
        icon: Bell,
        href: "/dashboard/alerts",
    },
    {
        title: "Settings",
        icon: Settings,
        href: "/settings",
    },
]

export function Sidebar() {
    return (
        <div className="flex h-screen w-64 flex-col border-r bg-muted/30">
            <div className="flex h-14 items-center border-b px-4">
                <Link href="/" className="flex items-center gap-2 font-semibold">
                    Supply Chain Risk AI
                </Link>
            </div>
            <div className="flex-1 overflow-auto py-2">
                <nav className="grid gap-1 px-2">
                    {sidebarLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-foreground",
                                "hover:bg-muted"
                            )}
                        >
                            <link.icon className="h-4 w-4" />
                            {link.title}
                        </Link>
                    ))}
                </nav>
            </div>
            <div className="mt-auto p-4">
                <Button variant="outline" className="w-full justify-start gap-2">
                    <LogOut className="h-4 w-4" />
                    Logout
                </Button>
            </div>
        </div>
    )
}
