"use client";

import { motion } from "framer-motion";
import {
    Users, Briefcase, Plus, Search,
    BarChart3, Settings, MoreHorizontal,
    Clock, CheckCircle, XCircle, MessageSquare, Star
} from "lucide-react";
import Link from "next/link";

export default function EmployerDashboard() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Hiring Dashboard</h1>
                    <p className="text-muted-foreground">Browse student portfolios and manage your conversations.</p>
                </div>
                <Link
                    href="/students"
                    className="bg-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-all shadow-xl shadow-primary/20"
                >
                    <Search className="w-5 h-5" /> Browse Student Talent
                </Link>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {[
                    { label: "Active Conversations", value: "12", icon: MessageSquare, color: "text-blue-500" },
                    { label: "Students Contacted", value: "48", icon: Users, color: "text-purple-500" },
                    { label: "Talent Bookmarked", value: "15", icon: Star, icon2: true, color: "text-emerald-500" },
                ].map((stat, i) => (
                    <div key={i} className="glass p-8 rounded-[2rem] border border-glass-border">
                        <div className={`w-12 h-12 bg-muted rounded-2xl flex items-center justify-center mb-6 ${stat.color}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <p className="text-sm font-medium text-muted-foreground mb-1">{stat.label}</p>
                        <h3 className="text-3xl font-extrabold">{stat.value}</h3>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Recent Student Profiles */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold">Recommended for You</h2>
                        <div className="flex items-center gap-2 text-sm font-semibold text-primary cursor-pointer hover:underline">
                            See more <Search className="w-4 h-4" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            { name: "Sarah Ahmed", skills: "Graphic Design, UI/UX", university: "CU", score: "98%" },
                            { name: "Tanvir Hossain", skills: "Web Dev, Python", university: "CUET", score: "95%" },
                            { name: "Maria Khan", skills: "Copywriting, SEO", university: "BRAC", score: "92%" },
                            { name: "Rahat Kabir", skills: "Social Media, Video", university: "NSU", score: "89%" },
                        ].map((student, i) => (
                            <div key={i} className="glass p-6 rounded-3xl border border-glass-border hover:border-primary/30 transition-all flex items-center justify-between group cursor-pointer">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center font-bold text-primary">
                                        {student.name[0]}
                                    </div>
                                    <div>
                                        <h4 className="font-bold group-hover:text-primary transition-colors">{student.name}</h4>
                                        <p className="text-xs text-muted-foreground">{student.skills}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">
                                    {student.score} Match
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Messaging Overview */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold">Active Conversations</h2>
                    <div className="space-y-4">
                        {[
                            { name: "John Smith", role: "Creative", lastMsg: "Sent you a message", time: "2h ago" },
                            { name: "Emily Davis", role: "Dev", lastMsg: "Replied to inquiry", time: "5h ago" },
                            { name: "Mike Ross", role: "Marketing", lastMsg: "Schedule call?", time: "Yesterday" },
                        ].map((chat, i) => (
                            <div key={i} className="glass p-5 rounded-2xl border border-glass-border flex items-center gap-4 cursor-pointer hover:bg-muted/10 transition-all">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary"></div>
                                <div className="flex-grow">
                                    <div className="flex items-center justify-between">
                                        <h4 className="text-sm font-bold">{chat.name}</h4>
                                        <span className="text-[10px] text-muted-foreground">{chat.time}</span>
                                    </div>
                                    <p className="text-[10px] text-muted-foreground font-medium truncate">{chat.lastMsg}</p>
                                </div>
                            </div>
                        ))}
                        <Link href="/messages" className="w-full block text-center py-4 rounded-xl glass text-sm font-bold hover:bg-muted/50 transition-all">
                            Open Messaging Hub
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
