"use client";

import { useState } from "react";
import {
    Search, MapPin, GraduationCap, Star,
    Filter, SlidersHorizontal, MessageSquare,
    Globe, User, Zap, Mail
} from "lucide-react";
import Link from "next/link";

const MOCK_STUDENTS = [
    {
        id: "1", name: "Sarah Ahmed", university: "University of Chittagong",
        skills: ["Graphic Design", "UI/UX", "Branding"],
        availability: "Part-time", rating: "4.9", reviews: 12,
        avatar: "S"
    },
    {
        id: "2", name: "Tanvir Hossain", university: "CUET",
        skills: ["Web Development", "React", "Python"],
        availability: "Flexible", rating: "5.0", reviews: 8,
        avatar: "T"
    },
    {
        id: "3", name: "Maria Khan", university: "BRAC University",
        skills: ["Content Writing", "SEO", "Copywriting"],
        availability: "Evenings", rating: "4.8", reviews: 15,
        avatar: "M"
    },
    {
        id: "4", name: "Rahat Kabir", university: "North South University",
        skills: ["Social Media", "Video Editing", "Ads"],
        availability: "Weekends", rating: "4.7", reviews: 21,
        avatar: "R"
    },
];

export default function StudentDirectoryPage() {
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="flex flex-col gap-8 mb-16">
                <div className="max-w-2xl">
                    <h1 className="text-4xl font-bold mb-4">Browse Student <span className="gradient-text">Talent</span></h1>
                    <p className="text-muted-foreground">Find and hire top-rated students from leading universities.</p>
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-grow glass p-1.5 rounded-2xl border border-glass-border flex items-center shadow-lg focus-within:border-primary/50 transition-all">
                        <div className="flex items-center gap-3 px-4 flex-grow">
                            <Search className="w-5 h-5 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search by skill, name, or university..."
                                className="bg-transparent border-none outline-none w-full py-3 font-medium"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:scale-[1.02] transition-all">
                            Search
                        </button>
                    </div>
                    <button className="glass px-6 py-4 rounded-2xl flex items-center gap-3 font-bold hover:bg-muted/50 transition-all">
                        <SlidersHorizontal className="w-5 h-5" /> Filters
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                {/* Sidebar Filters */}
                <div className="hidden lg:block space-y-8">
                    <div className="space-y-4">
                        <h4 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">Categories</h4>
                        <div className="flex flex-col gap-3">
                            {["All Talent", "Creative & Design", "Tech & Software", "Admin & Support", "Marketing", "Tutors"].map(cat => (
                                <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                                    <input type="checkbox" className="w-4 h-4 accent-primary" />
                                    <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">{cat}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-border">
                        <h4 className="font-bold text-sm uppercase tracking-widest text-muted-foreground">Availability</h4>
                        <div className="flex flex-col gap-3">
                            {["Full-time", "Part-time", "Flexible", "Weekends", "Evenings"].map(time => (
                                <label key={time} className="flex items-center gap-3 cursor-pointer group">
                                    <input type="checkbox" className="w-4 h-4 accent-primary" />
                                    <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">{time}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Student Grid */}
                <div className="lg:col-span-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {MOCK_STUDENTS.map((student) => (
                            <div key={student.id} className="glass p-8 rounded-[2rem] border border-glass-border hover:border-primary/40 transition-all group relative overflow-hidden flex flex-col h-full">
                                <div className="flex items-start justify-between mb-6">
                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-2xl text-white shadow-lg">
                                        {student.avatar}
                                    </div>
                                    <div className="flex items-center gap-1 font-bold text-primary bg-primary/5 px-3 py-1 rounded-full text-sm">
                                        <Star className="w-4 h-4 fill-primary" /> {student.rating}
                                    </div>
                                </div>

                                <div className="flex-grow space-y-4">
                                    <div>
                                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors mb-1">{student.name}</h3>
                                        <p className="text-sm font-semibold text-muted-foreground flex items-center gap-1.5">
                                            <GraduationCap className="w-4 h-4" /> {student.university}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {student.skills.map(skill => (
                                            <span key={skill} className="px-3 py-1 rounded-full bg-muted/50 border border-border text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-8 pt-6 border-t border-border/50 flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                                        <Zap className="w-4 h-4 text-secondary" /> {student.availability}
                                    </div>
                                    <Link
                                        href={`/messages?student=${student.id}`}
                                        className="flex items-center gap-2 text-sm font-bold text-primary hover:underline"
                                    >
                                        Contact Student <Mail className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
