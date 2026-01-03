"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    Building2,
    Briefcase,
    Settings,
    LogOut,
    CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils"; // Assuming cn utility exists, if not I will use template literals

export default function AdminSidebar() {
    const pathname = usePathname();

    const navItems = [
        { icon: LayoutDashboard, label: "Dashboard", href: "/admin" },
        { icon: Users, label: "Verify Students", href: "/admin/verify-students" },
        { icon: Building2, label: "Verify Companies", href: "/admin/verify-companies" },
        { icon: Briefcase, label: "Manage Jobs", href: "/admin/jobs" },
        { icon: Settings, label: "Settings", href: "/admin/settings" },
    ];

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-background border-r border-border p-6 flex flex-col z-50">
            <div className="flex items-center gap-3 mb-10 px-2">
                <CheckCircle2 className="w-8 h-8 text-primary" />
                <span className="text-xl font-bold tracking-tight">Admin<span className="text-primary">HUB</span></span>
            </div>

            <nav className="flex-1 space-y-1">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                    : "hover:bg-muted text-muted-foreground hover:text-foreground"
                                }`}
                        >
                            <item.icon className={`w-5 h-5 ${isActive ? "text-primary-foreground" : "group-hover:text-primary transition-colors"}`} />
                            <span className="font-medium text-sm">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="pt-6 border-t border-border mt-auto">
                <button className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-muted-foreground hover:bg-red-500/10 hover:text-red-500 transition-all duration-200">
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium text-sm">Logout</span>
                </button>
            </div>
        </aside>
    );
}
