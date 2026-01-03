"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, GraduationCap, MapPin, Plus, X, Globe, Briefcase, Calendar } from "lucide-react";

const SKILLS_OPTIONS = [
    "Social Media", "Graphic Design", "Content Writing", "Event Planning",
    "Data Entry", "Customer Support", "Video Editing", "Translation",
    "Tutoring", "Sales", "Web Development", "Photography"
];

export default function ProfileSetup() {
    const [skills, setSkills] = useState<string[]>([]);
    const [newSkill, setNewSkill] = useState("");

    const toggleSkill = (skill: string) => {
        if (skills.includes(skill)) {
            setSkills(skills.filter(s => s !== skill));
        } else if (skills.length < 8) {
            setSkills([...skills, skill]);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <div className="flex items-center gap-4 mb-12">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                    <Sparkles className="w-8 h-8" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold">Complete your profile</h1>
                    <p className="text-muted-foreground">Help us find the best opportunities for you.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="md:col-span-2 space-y-12">
                    {/* Education & Bio */}
                    <section className="space-y-6">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            <GraduationCap className="w-5 h-5 text-primary" /> Education & About
                        </h3>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">University</label>
                                <input type="text" placeholder="e.g. University of Chittagong" className="w-full glass bg-muted/20 px-4 py-3 rounded-xl border border-glass-border focus:border-primary outline-none transition-all" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Field of Study</label>
                                    <input type="text" placeholder="e.g. Computer Science" className="w-full glass bg-muted/20 px-4 py-3 rounded-xl border border-glass-border focus:border-primary outline-none transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold">Year of Study</label>
                                    <select className="w-full glass bg-muted/20 px-4 py-3 rounded-xl border border-glass-border focus:border-primary outline-none transition-all appearance-none">
                                        <option>1st Year</option>
                                        <option>2nd Year</option>
                                        <option>3rd Year</option>
                                        <option>4th Year</option>
                                        <option>Masters</option>
                                    </select>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Short Bio</label>
                                <textarea rows={4} placeholder="Tell us about yourself and what kind of work you're looking for..." className="w-full glass bg-muted/20 px-4 py-3 rounded-xl border border-glass-border focus:border-primary outline-none transition-all resize-none"></textarea>
                            </div>
                        </div>
                    </section>

                    {/* Skills */}
                    <section className="space-y-6">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-primary" /> Skills & Expertise
                        </h3>
                        <p className="text-sm text-muted-foreground">Select up to 8 skills that you're proficient in.</p>

                        <div className="flex flex-wrap gap-2">
                            {SKILLS_OPTIONS.map(skill => (
                                <button
                                    key={skill}
                                    onClick={() => toggleSkill(skill)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${skills.includes(skill) ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105' : 'glass border-glass-border hover:border-primary/50'}`}
                                >
                                    {skill}
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Portfolio */}
                    <section className="space-y-6">
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            <Globe className="w-5 h-5 text-primary" /> Portfolio & Links
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">Portfolio URL</label>
                                <input type="text" placeholder="https://..." className="w-full glass bg-muted/20 px-4 py-3 rounded-xl border border-glass-border focus:border-primary outline-none transition-all" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold">LinkedIn Profile</label>
                                <input type="text" placeholder="https://linkedin.com/in/..." className="w-full glass bg-muted/20 px-4 py-3 rounded-xl border border-glass-border focus:border-primary outline-none transition-all" />
                            </div>
                        </div>
                    </section>

                    <div className="pt-8">
                        <button className="w-full md:w-auto bg-primary text-white px-12 py-4 rounded-2xl font-bold hover:scale-105 transition-all shadow-xl shadow-primary/20">
                            Save Profile
                        </button>
                    </div>
                </div>

                {/* Sidebar Info / Availability */}
                <div className="space-y-8">
                    <div className="glass p-8 rounded-[2rem] border border-glass-border">
                        <h4 className="font-bold mb-6 flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-primary" /> Availability
                        </h4>
                        <div className="space-y-4">
                            {["Full-time", "Part-time", "Weekends", "Evenings", "Shifts"].map(time => (
                                <label key={time} className="flex items-center gap-3 cursor-pointer group">
                                    <div className="w-5 h-5 rounded border border-glass-border flex items-center justify-center group-hover:border-primary transition-colors">
                                        <div className="w-3 h-3 bg-primary rounded-sm opacity-0 group-hover:opacity-20"></div>
                                    </div>
                                    <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">{time}</span>
                                    <input type="checkbox" className="hidden" />
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="glass p-8 rounded-[2rem] border border-glass-border bg-primary/5">
                        <h4 className="font-bold mb-4 text-primary">Pro Tip</h4>
                        <p className="text-sm text-balance leading-relaxed text-muted-foreground">
                            Profiles with detailed bios and portfolio links are 3x more likely to be hired by premium employers.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
