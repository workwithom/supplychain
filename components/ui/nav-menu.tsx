"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Button } from "@/components/ui/button"

export function MainNav() {
  const pathname = usePathname()

  return (
    <div className="flex items-center space-x-4 lg:space-x-6">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <Link href="/" passHref>
              <Button variant={pathname === "/" ? "default" : "ghost"}>
                Home
              </Button>
            </Link>
          </NavigationMenuItem>
          
          <NavigationMenuItem>
            <NavigationMenuTrigger>Dashboard</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-3 p-4 w-[400px]">
                <Link href="/dashboard" className="block p-2 hover:bg-accent rounded-md">
                  Overview
                </Link>
                <Link href="/dashboard/analytics" className="block p-2 hover:bg-accent rounded-md">
                  Analytics
                </Link>
                <Link href="/dashboard/alerts" className="block p-2 hover:bg-accent rounded-md">
                  Alerts
                </Link>
                <Link href="/dashboard/simulator" className="block p-2 hover:bg-accent rounded-md">
                  Simulator
                </Link>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <Link href="/about" passHref>
              <Button variant={pathname === "/about" ? "default" : "ghost"}>
                About
              </Button>
            </Link>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      <div className="ml-auto flex items-center space-x-2">
        <Link href="/login" passHref>
          <Button variant="outline">Login</Button>
        </Link>
        <Link href="/signup" passHref>
          <Button>Sign Up</Button>
        </Link>
      </div>
    </div>
  )
}
