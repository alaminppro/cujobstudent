"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Briefcase, User, Bell, LogOut } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
                isScrolled ? "glass py-3" : "bg-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Briefcase className="text-white w-6 h-6" />
                    </div>
                    <span className="text-xl font-bold gradient-text tracking-tight">UniJobs</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <Link href="/students" className="text-sm font-medium hover:text-primary transition-colors">Browse Students</Link>
                    <Link href="/employers" className="text-sm font-medium hover:text-primary transition-colors">Hire Talent</Link>
                    <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">About</Link>
                    <div className="h-6 w-[1px] bg-border mx-2"></div>
                    <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors">Sign In</Link>
                    <Link
                        href="/register"
                        className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                    >
                        Get Started
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="absolute top-full left-0 right-0 glass border-t border-border p-6 md:hidden flex flex-col gap-4 animate-in slide-in-from-top duration-300">
                    <Link href="/jobs" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium">Find Jobs</Link>
                    <Link href="/employers" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium">For Employers</Link>
                    <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium">About</Link>
                    <div className="h-[1px] w-full bg-border my-2"></div>
                    <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="text-base font-medium">Sign In</Link>
                    <Link
                        href="/register"
                        onClick={() => setMobileMenuOpen(false)}
                        className="bg-primary text-white p-3 rounded-xl text-center font-semibold"
                    >
                        Get Started
                    </Link>
                </div>
            )}
        </nav>
    );
}
