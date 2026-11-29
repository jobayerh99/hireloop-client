
"use client";

import React from "react";
import Link from "next/link";
import {
    BriefcaseBusiness,
    Eye,
    EyeOff,
    ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const SignUpPage = () => {
    const [showPassword, setShowPassword] = React.useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Better Auth registration will be implemented here.
    };

    return (
        <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-page px-4 py-10 font-sans sm:py-14">

            {/* Background Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-brand/10 blur-[120px]"
            />

            {/* Sign Up Card */}
            <Card className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-[#101012]/90 shadow-[0_25px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl">

                <CardHeader className="space-y-5 px-6 pb-6 pt-8 sm:px-8 sm:pt-9">

                    {/* Logo */}
                    <Link
                        href="/"
                        className="inline-flex w-fit items-center gap-2.5 transition-opacity hover:opacity-80"
                    >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-brand-foreground shadow-lg shadow-brand/20">
                            <BriefcaseBusiness className="h-5 w-5" />
                        </div>

                        <span className="font-manrope text-xl font-bold tracking-tight text-white">
                            HireLoop
                        </span>
                    </Link>

                    {/* Heading */}
                    <div className="space-y-2 pt-2">
                        <CardTitle className="font-manrope text-3xl font-bold tracking-tight text-white">
                            Create your account
                        </CardTitle>

                        <CardDescription className="text-sm leading-relaxed text-white/60">
                            Join HireLoop and discover opportunities to build your dream career.
                        </CardDescription>
                    </div>
                </CardHeader>

                <CardContent className="space-y-6 px-6 pb-8 sm:px-8 sm:pb-9">

                    {/* Sign Up Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Full Name */}
                        <div className="space-y-2">
                            <Label
                                htmlFor="name"
                                className="text-sm font-medium text-white/80"
                            >
                                Full name
                            </Label>

                            <Input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="Enter your full name"
                                autoComplete="name"
                                required
                                className="h-12 rounded-xl border-white/10 bg-white/5 px-4 text-white placeholder:text-white/30 transition-all hover:border-white/20 focus-visible:border-brand/60 focus-visible:ring-2 focus-visible:ring-brand/20"
                            />
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                            <Label
                                htmlFor="email"
                                className="text-sm font-medium text-white/80"
                            >
                                Email address
                            </Label>

                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="you@example.com"
                                autoComplete="email"
                                required
                                className="h-12 rounded-xl border-white/10 bg-white/5 px-4 text-white placeholder:text-white/30 transition-all hover:border-white/20 focus-visible:border-brand/60 focus-visible:ring-2 focus-visible:ring-brand/20"
                            />
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <Label
                                htmlFor="password"
                                className="text-sm font-medium text-white/80"
                            >
                                Password
                            </Label>

                            <div className="relative">
                                <Input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create a password"
                                    autoComplete="new-password"
                                    required
                                    className="h-12 rounded-xl border-white/10 bg-white/5 px-4 pr-12 text-white placeholder:text-white/30 transition-all hover:border-white/20 focus-visible:border-brand/60 focus-visible:ring-2 focus-visible:ring-brand/20"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={
                                        showPassword ? "Hide password" : "Show password"
                                    }
                                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-white/40 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div className="space-y-2">
                            <Label
                                htmlFor="confirmPassword"
                                className="text-sm font-medium text-white/80"
                            >
                                Confirm password
                            </Label>

                            <div className="relative">
                                <Input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Confirm your password"
                                    autoComplete="new-password"
                                    required
                                    className="h-12 rounded-xl border-white/10 bg-white/5 px-4 pr-12 text-white placeholder:text-white/30 transition-all hover:border-white/20 focus-visible:border-brand/60 focus-visible:ring-2 focus-visible:ring-brand/20"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(!showConfirmPassword)
                                    }
                                    aria-label={
                                        showConfirmPassword
                                            ? "Hide confirm password"
                                            : "Show confirm password"
                                    }
                                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-white/40 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            className="h-12 w-full rounded-xl bg-brand text-sm font-semibold text-brand-foreground shadow-lg shadow-brand/20 transition-all hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-brand/30 active:translate-y-0"
                        >
                            Create account
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </form>

                    {/* Social Login Separator */}
                    <div className="flex items-center gap-4">
                        <Separator className="flex-1 bg-white/10" />

                        <span className="whitespace-nowrap text-[11px] font-medium tracking-wider text-white/40">
                            OR SIGN UP WITH
                        </span>

                        <Separator className="flex-1 bg-white/10" />
                    </div>

                    {/* Social Login */}
                    <div className="grid grid-cols-2 gap-3">

                        {/* Google */}
                        <Button
                            type="button"
                            variant="outline"
                            className="h-11 rounded-xl border-white/15 bg-white/5 text-white transition-all hover:border-white/25 hover:bg-white/10 hover:text-white"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                className="mr-2 h-4 w-4"
                                aria-hidden="true"
                            >
                                <path
                                    fill="currentColor"
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.09-1.92 3.27-4.75 3.27-8.1Z"
                                />
                                <path
                                    fill="currentColor"
                                    opacity=".8"
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0 0 12 23Z"
                                />
                                <path
                                    fill="currentColor"
                                    opacity=".65"
                                    d="M5.84 14.11A6.6 6.6 0 0 1 5.5 12c0-.73.12-1.44.34-2.11V7.05H2.15A11 11 0 0 0 1 12c0 1.78.43 3.46 1.15 4.95l3.69-2.84Z"
                                />
                                <path
                                    fill="currentColor"
                                    opacity=".9"
                                    d="M12 5.36c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.1 14.97 1 12 1a11 11 0 0 0-9.85 6.05l3.69 2.84C6.71 7.29 9.14 5.36 12 5.36Z"
                                />
                            </svg>
                            Google
                        </Button>

                        {/* GitHub */}
                        <Button
                            type="button"
                            variant="outline"
                            className="h-11 rounded-xl border-white/15 bg-white/5 text-white transition-all hover:border-white/25 hover:bg-white/10 hover:text-white"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                className="mr-2 h-4 w-4"
                                aria-hidden="true"
                                fill="currentColor"
                            >
                                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.65.25 2.87.13 3.17.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.3c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
                            </svg>
                            GitHub
                        </Button>
                    </div>

                    {/* Sign In Link */}
                    <p className="pt-1 text-center text-sm text-white/60">
                        Already have an account?{" "}
                        <Link
                            href="/sign-in"
                            className="font-semibold text-brand transition-colors hover:text-brand-hover"
                        >
                            Sign in
                        </Link>
                    </p>

                </CardContent>
            </Card>
        </main>
    );
};

export default SignUpPage;
