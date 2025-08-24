import { auth } from "@/lib/auth"
import { Metadata } from "next"
import { Sidebar } from "./components/sidebar"
import { redirect } from "next/navigation"

export const metadata: Metadata = {
    title: "Dashboard Layout",
    description: "Dashboard layout for the Supply Chain Risk Management Platform",
}

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await auth()

    if (!session) {
        redirect("/login")
    }

    return (
        <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1">{children}</main>
        </div>
    )
}
