"use client";

import { motion } from "framer-motion";
import { ArrowRight, Search, Zap, Shield, Star, User, Briefcase, MapPin } from "lucide-react";
import Link from "next/link";

export default function Hero() {
    return (
        <div className="relative overflow-hidden pt-10 pb-20 md:pt-20 md:pb-32">
            {/* Background Blobs */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10 animate-pulse"></div>
            <div className="absolute top-20 -right-4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10 animate-pulse delay-700"></div>

            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
                    >
                        <Star className="w-4 h-4 fill-primary" />
                        <span>The #1 Job Platform for Students</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
                    >
                        The Best Student <span className="gradient-text">Talent Directory</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed"
                    >
                        Showcase your skills, build your portfolio, and get hired by top local employers. Flexible work that fits your university life.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                    >
                        <Link
                            href="/register"
                            className="bg-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-105 transition-all shadow-xl shadow-primary/20"
                        >
                            Create Your Portfolio <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link
                            href="/students"
                            className="glass px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-muted/50 transition-all"
                        >
                            Hire Students <Zap className="w-5 h-5 text-secondary" />
                        </Link>
                    </motion.div>
                </div>

                {/* Search Bar / Fast Actions */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="glass p-4 rounded-3xl max-w-4xl mx-auto shadow-2xl flex flex-col md:flex-row gap-4 mb-24"
                >
                    <div className="flex-grow flex items-center gap-3 px-4 py-3 bg-muted/30 rounded-2xl border border-border">
                        <Search className="text-muted-foreground w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search by skill (e.g. Graphic Design, Tutoring)..."
                            className="bg-transparent border-none outline-none w-full text-sm"
                        />
                    </div>
                    <div className="flex-grow flex items-center gap-3 px-4 py-3 bg-muted/30 rounded-2xl border border-border">
                        <MapPin className="text-muted-foreground w-5 h-5" />
                        <input
                            type="text"
                            placeholder="University or Location"
                            className="bg-transparent border-none outline-none w-full text-sm"
                        />
                    </div>
                    <button className="bg-foreground text-background px-8 py-3 rounded-2xl font-semibold hover:opacity-90 transition-opacity">
                        Search
                    </button>
                </motion.div>

                {/* Stats / Proof */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                        { label: "Verified Students", value: "10k+", icon: User },
                        { label: "Talent Categories", value: "50+", icon: Briefcase },
                        { label: "Active Employers", value: "500+", icon: Zap },
                        { label: "Success Stories", value: "2.5k+", icon: Shield },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                            className="text-center"
                        >
                            <div className="w-12 h-12 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4 border border-border">
                                <stat.icon className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
                            <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
