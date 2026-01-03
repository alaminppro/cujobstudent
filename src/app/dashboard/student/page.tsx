"use client";

import { motion } from "framer-motion";
import {
    Search, Star, ChevronRight, MessageSquare,
    ArrowUpRight, User, Sparkles, BookOpen, Clock, MapPin
} from "lucide-react";
import Link from "next/link";

export default function StudentDashboard() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Portfolio Overview, Sarah! 👋</h1>
                    <p className="text-muted-foreground">Your profile has been viewed 142 times this week.</p>
                </div>
                <div className="flex gap-3">
                    <Link href="/profile/setup" className="bg-primary text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 hover:scale-105 transition-all shadow-lg shadow-primary/20">
                        Edit Portfolio
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Main Content: Performance */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="glass p-8 rounded-[2.5rem] border border-glass-border bg-primary/5">
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-primary">
                                <Search className="w-5 h-5" /> Profile Visibility
                            </h3>
                            <p className="text-sm text-muted-foreground mb-6">Your profile is appearing in searches for "Graphic Design" and "UI/UX".</p>
                            <div className="flex items-end gap-2 text-4xl font-extrabold">
                                +24% <span className="text-sm font-bold text-emerald-500 mb-2">up</span>
                            </div>
                        </div>
                        <div className="glass p-8 rounded-[2.5rem] border border-glass-border">
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                <Star className="w-5 h-5 text-amber-500" /> Reputation
                            </h3>
                            <p className="text-sm text-muted-foreground mb-6">You have a consistent 4.9 star rating from 12 completed projects.</p>
                            <div className="flex items-center gap-1 text-3xl font-extrabold text-amber-500">
                                4.9 <span className="text-muted-foreground text-sm font-bold mt-2">/ 5.0</span>
                            </div>
                        </div>
                    </div>

                    <section className="glass p-8 rounded-[2.5rem] border border-glass-border">
                        <h3 className="text-xl font-bold mb-8">Recent Profile Activity</h3>
                        <div className="space-y-6">
                            {[
                                { company: "Coastal Coffee", action: "Viewed your portfolio", time: "2 hours ago" },
                                { company: "TechFlow Agency", action: "Saved your profile", time: "5 hours ago" },
                                { company: "NSU Event Team", action: "Viewed your portfolio", time: "Yesterday" },
                            ].map((activity, i) => (
                                <div key={i} className="flex items-center justify-between py-4 border-b border-border/50 last:border-0 group cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center font-bold text-primary">
                                            {activity.company[0]}
                                        </div>
                                        <div>
                                            <h4 className="font-bold group-hover:text-primary transition-colors">{activity.company}</h4>
                                            <p className="text-sm text-muted-foreground">{activity.action}</p>
                                        </div>
                                    </div>
                                    <span className="text-xs text-muted-foreground font-medium">{activity.time}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Sidebar: Messages & Contacts */}
                <div className="space-y-8">
                    <section className="glass p-8 rounded-[2.5rem] border border-glass-border bg-gradient-to-br from-primary/5 to-transparent">
                        <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                            <MessageSquare className="w-5 h-5 text-primary" /> Hiring Inquiries
                        </h3>
                        <div className="space-y-6">
                            {[
                                { name: "Tom (TechFlow)", role: "Talent Scout", status: "Waiting", color: "bg-blue-500" },
                                { name: "Sarah (NSU)", role: "Coordinator", status: "Active", color: "bg-emerald-500" },
                            ].map((contact, i) => (
                                <div key={i} className="flex items-center justify-between group cursor-pointer">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-2 h-2 rounded-full ${contact.color}`}></div>
                                        <div>
                                            <p className="text-sm font-bold group-hover:text-primary transition-colors">{contact.name}</p>
                                            <p className="text-[10px] text-muted-foreground font-medium uppercase">{contact.role}</p>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                                </div>
                            ))}
                        </div>
                        <Link href="/messages" className="w-full mt-8 py-3 rounded-xl bg-primary text-white text-sm font-bold hover:opacity-90 transition-all flex items-center justify-center">
                            Go to Inbox
                        </Link>
                    </section>

                    <section className="glass p-8 rounded-[2.5rem] border border-glass-border">
                        <h3 className="font-bold text-lg mb-4">Profile Strength</h3>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="flex-grow h-2 bg-muted rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500" style={{ width: "85%" }}></div>
                            </div>
                            <span className="text-sm font-bold text-emerald-500">85%</span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                            Add a portfolio link to reach 100% and get featured in our talent spotlight.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
