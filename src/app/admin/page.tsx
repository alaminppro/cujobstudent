"use client";

import { motion } from "framer-motion";
import {
    Users,
    Building2,
    Briefcase,
    Clock,
    ArrowUpRight,
    TrendingUp,
    UserCheck,
    AlertCircle
} from "lucide-react";

const stats = [
    {
        label: "Total Students",
        value: "12.4k",
        change: "+12.5%",
        icon: Users,
        color: "text-blue-500",
        bg: "bg-blue-500/10"
    },
    {
        label: "Active Companies",
        value: "482",
        change: "+5.2%",
        icon: Building2,
        color: "text-purple-500",
        bg: "bg-purple-500/10"
    },
    {
        label: "Pending Verification",
        value: "84",
        change: "High Priority",
        icon: Clock,
        color: "text-amber-500",
        bg: "bg-amber-500/10"
    },
    {
        label: "Verified Users",
        value: "4.2k",
        change: "+18.3%",
        icon: UserCheck,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10"
    },
];

export default function AdminDashboard() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">System Overview</h1>
                <p className="text-muted-foreground mt-1">Monitor platform growth and pending moderator actions.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass p-6 rounded-[2rem] border border-glass-border hover:border-primary/30 transition-all group"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className={`p-3 rounded-2xl ${stat.bg}`}>
                                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                            </div>
                            <div className="text-[10px] font-bold px-2 py-1 rounded-full bg-muted text-muted-foreground uppercase flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" /> {stat.change}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-sm font-medium text-muted-foreground">{stat.label}</h3>
                            <p className="text-2xl font-bold mt-1 tracking-tight">{stat.value}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass p-8 rounded-[2.5rem] border border-glass-border">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-xl font-bold tracking-tight">Recent Registration Trends</h2>
                        <div className="flex gap-2">
                            <button className="text-xs font-bold px-3 py-1.5 rounded-lg bg-primary text-white">Daily</button>
                            <button className="text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-colors">Weekly</button>
                        </div>
                    </div>
                    <div className="h-64 flex items-end justify-between gap-4 px-2">
                        {[40, 70, 45, 90, 65, 80, 50, 85, 60, 95, 75, 55].map((val, i) => (
                            <div key={i} className="flex-1 group relative">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${val}%` }}
                                    transition={{ delay: i * 0.05, duration: 1 }}
                                    className="w-full bg-gradient-to-t from-primary to-primary/40 rounded-t-lg transition-all group-hover:from-primary group-hover:to-secondary shadow-lg shadow-primary/10"
                                />
                                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-foreground text-background text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                    {val}%
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass p-8 rounded-[2.5rem] border border-glass-border bg-primary/5">
                    <div className="flex items-center gap-2 text-primary mb-6">
                        <AlertCircle className="w-5 h-5" />
                        <h2 className="text-lg font-bold">Urgent Verification</h2>
                    </div>
                    <div className="space-y-4">
                        {[
                            { name: "John Smith", type: "Student", time: "2m ago" },
                            { name: "TechFlow Ltd", type: "Company", time: "15m ago" },
                            { name: "Sarah Connor", type: "Student", time: "1h ago" },
                            { name: "FutureLabs", type: "Company", time: "3h ago" },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-background border border-border/50 hover:border-primary/30 cursor-pointer transition-all group">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-xs text-primary">
                                        {item.name[0]}
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold group-hover:text-primary transition-colors">{item.name}</p>
                                        <p className="text-[10px] text-muted-foreground">{item.type}</p>
                                    </div>
                                </div>
                                <span className="text-[10px] font-medium text-muted-foreground">{item.time}</span>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-8 py-3 rounded-xl bg-primary text-white font-bold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-2">
                        Process All <ArrowUpRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
