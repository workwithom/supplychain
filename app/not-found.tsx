import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFoundPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
            <Image
                src="/placeholder.svg"
                alt="404 Illustration"
                width={300}
                height={300}
                className="mb-8"
            />
            <h1 className="text-4xl font-bold mb-4">Oops! Shipment Lost</h1>
            <p className="text-muted-foreground text-center mb-8 max-w-md">
                Looks like this supply chain route doesn't exist. Our AI agents are recalculating the optimal path...
            </p>
            <Link href="/">
                <Button>Return to Base</Button>
            </Link>
        </div>
    )
}
