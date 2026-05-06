"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { HeartPulse } from "lucide-react";
import { usePathname } from "next/navigation";

export function Navbar() {
  const pathname = usePathname();
  const isProvider = pathname?.startsWith("/provider");

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <HeartPulse className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl tracking-tight">NutriCare</span>
        </Link>

        <div className="flex items-center space-x-6">
          <div className="hidden md:flex space-x-4">
            <Link
              href="/dashboard"
              className={`text-sm font-medium transition-colors hover:text-primary ${pathname === '/dashboard' ? 'text-foreground' : 'text-muted-foreground'}`}
            >
              Patient Dashboard
            </Link>
            <Link
              href="/provider"
              className={`text-sm font-medium transition-colors hover:text-primary ${pathname === '/provider' ? 'text-foreground' : 'text-muted-foreground'}`}
            >
              Provider Portal
            </Link>
          </div>

          <div className="flex items-center space-x-4">

            {/* <Button variant="default" size="sm" asChild> */}
            <Button variant="default" size="sm">
              <Link href="/login">Sign In</Link>
            </Button>
            {/* Mock Logged-in state Avatar */}
            {/* <Avatar className="h-8 w-8 cursor-pointer">
              <AvatarImage src="https://github.com/shadcn.png" alt="@user" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar> */}
          </div>
        </div>
      </div>
    </nav>
  );
}
