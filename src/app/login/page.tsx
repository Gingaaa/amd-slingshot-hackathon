import { Metadata } from "next";
import Link from "next/link";
import { HeartPulse } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata: Metadata = {
  title: "Login | NutriCare",
  description: "Login to your account",
};

export default function LoginPage() {
  return (
    <div className="container relative min-h-[calc(100vh-4rem)] flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
      <div className="relative hidden h-full flex-col bg-muted p-10 text-white lg:flex dark:border-r">
        <div className="absolute inset-0 bg-zinc-900" />
        <div className="relative z-20 flex items-center text-lg font-medium space-x-2">
          <HeartPulse className="h-6 w-6" />
          <span>NutriCare</span>
        </div>
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-lg">
              &ldquo;This app has completely transformed how our clinic monitors patient nutrition. The dynamic AI assistant makes it incredibly easy for patients to log their meals.&rdquo;
            </p>
            <footer className="text-sm">Dr. Sarah Chen, Chief of Dietetics</footer>
          </blockquote>
        </div>
      </div>
      <div className="lg:p-8 flex items-center justify-center h-full">
        <Card className="w-full max-w-md mx-auto">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl">Sign in to your account</CardTitle>
            <CardDescription>
              Enter your email below to log in to NutriCare
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" />
            </div>
            {/* <Button className="w-full" asChild> */}
            <Button className="w-full">
              <Link href="/dashboard">Sign In (Mock)</Link>
            </Button>
          </CardContent>
          <CardFooter className="flex flex-col space-y-2 text-center text-sm">
            <p className="text-muted-foreground">
              Are you a Healthcare Provider?{" "}
              <Link
                href="/provider"
                className="underline underline-offset-4 hover:text-primary"
              >
                Go to Provider Portal
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
