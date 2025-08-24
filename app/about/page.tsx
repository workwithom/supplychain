import { Metadata } from "next"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export const metadata: Metadata = {
    title: "About - Supply Chain Risk Management",
    description: "About our project and team",
}

export default function AboutPage() {
    return (
        <div className="container py-12">
            <h1 className="text-4xl font-bold mb-8">About Our Project</h1>

            <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">Project Inspiration</h2>
                <p className="text-muted-foreground mb-6">
                    Our project was born during the AI & Supply Chain Hackathon 2025, addressing the critical need
                    for better risk management in global supply chains. We combine AI and real-time data to help
                    businesses predict and prevent supply chain disruptions.
                </p>
            </section>

            <section className="mb-12">
                <h2 className="text-2xl font-bold mb-4">Our Team</h2>
                <div className="grid gap-8 md:grid-cols-3">
                    {[
                        {
                            name: "Alex Chen",
                            role: "Full Stack Developer",
                            photo: "/placeholder-user.jpg"
                        },
                        {
                            name: "Sarah Johnson",
                            role: "AI Engineer",
                            photo: "/placeholder-user.jpg"
                        },
                        {
                            name: "Michael Lee",
                            role: "UX Designer",
                            photo: "/placeholder-user.jpg"
                        }
                    ].map((member) => (
                        <div key={member.name} className="flex flex-col items-center text-center">
                            <div className="relative w-32 h-32 mb-4">
                                <Image
                                    src={member.photo}
                                    alt={member.name}
                                    fill
                                    className="rounded-full object-cover"
                                />
                            </div>
                            <h3 className="text-xl font-semibold">{member.name}</h3>
                            <p className="text-muted-foreground">{member.role}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <h2 className="text-2xl font-bold mb-4">Future Scope</h2>
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-6 bg-card rounded-lg">
                        <h3 className="text-xl font-semibold mb-2">Enhanced AI Capabilities</h3>
                        <p className="text-muted-foreground">Implementing advanced machine learning models for more accurate risk prediction</p>
                    </div>
                    <div className="p-6 bg-card rounded-lg">
                        <h3 className="text-xl font-semibold mb-2">Global Integration</h3>
                        <p className="text-muted-foreground">Expanding our data sources and partnerships for worldwide coverage</p>
                    </div>
                </div>
            </section>
        </div>
    )
}
