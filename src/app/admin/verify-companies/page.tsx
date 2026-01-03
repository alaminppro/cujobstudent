"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Check,
    X,
    Eye,
    Search,
    Filter,
    Building2,
    Globe,
    Users,
    Calendar,
    ExternalLink
} from "lucide-react";

export default function CompanyVerification() {
    const [companies, setCompanies] = useState([
        {
            id: 1,
            name: "TechCorp Solutions",
            industry: "Software Development",
            size: "50-200",
            website: "techcorp.com",
            date: "2024-01-03",
            avatar: "TC"
        },
        {
            id: 2,
            name: "Global Marketing Inc",
            industry: "Advertising",
            size: "10-50",
            website: "globalmkt.net",
            date: "2024-01-02",
            avatar: "GM"
        },
        {
            id: 3,
            name: "EcoBuild Design",
            industry: "Construction",
            size: "200-500",
            website: "ecobuild.org",
            date: "2024-01-01",
            avatar: "EB"
        },
    ]);

    const removeCompany = (id: number) => {
        setCompanies(companies.filter(c => c.id !== id));
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Hirer Verification</h1>
                    <p className="text-muted-foreground mt-1">Review and approve company profiles to allow them to post jobs.</p>
                </div>
                <div className="flex gap-3">
                    <button className="glass px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-muted transition-all">
                        <Filter className="w-4 h-4" /> Filter
                    </button>
                </div>
            </div>

            <div className="glass overflow-hidden rounded-[2.5rem] border border-glass-border">
                <div className="p-6 border-b border-glass-border flex items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search companies..."
                            className="w-full bg-muted/50 border-none h-10 pl-10 pr-4 rounded-xl text-sm outline-none focus:ring-1 ring-primary/30 transition-all"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-muted/30">
                                <th className="px-8 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Company</th>
                                <th className="px-8 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Industry & Size</th>
                                <th className="px-8 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Submission</th>
                                <th className="px-8 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-glass-border">
                            <AnimatePresence mode="popLayout">
                                {companies.map((company) => (
                                    <motion.tr
                                        key={company.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="group hover:bg-muted/20 transition-colors"
                                    >
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center font-bold text-secondary group-hover:scale-110 transition-transform">
                                                    {company.avatar}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold group-hover:text-primary transition-colors">{company.name}</p>
                                                    <a href={`https://${company.website}`} target="_blank" className="text-[10px] text-primary flex items-center gap-1 hover:underline">
                                                        <Globe className="w-3 h-3" /> {company.website} <ExternalLink className="w-2 h-2" />
                                                    </a>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="space-y-1">
                                                <p className="text-sm font-medium flex items-center gap-1.5">
                                                    <Building2 className="w-4 h-4 text-muted-foreground" /> {company.industry}
                                                </p>
                                                <p className="text-[10px] text-muted-foreground flex items-center gap-1 font-bold italic">
                                                    <Users className="w-3 h-3" /> {company.size} employees
                                                </p>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <p className="text-sm font-medium flex items-center gap-1.5">
                                                <Calendar className="w-4 h-4 text-muted-foreground" /> {company.date}
                                            </p>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center justify-end gap-2">
                                                <button className="p-2 rounded-lg hover:bg-muted text-muted-foreground transition-all" title="View Details">
                                                    <Eye className="w-5 h-5" />
                                                </button>
                                                <button
                                                    onClick={() => removeCompany(company.id)}
                                                    className="p-2 rounded-lg hover:bg-emerald-500/10 text-emerald-500 transition-all"
                                                    title="Approve Company"
                                                >
                                                    <Check className="w-5 h-5" />
                                                </button>
                                                <button
                                                    onClick={() => removeCompany(company.id)}
                                                    className="p-2 rounded-lg hover:bg-red-500/10 text-red-500 transition-all"
                                                    title="Reject Company"
                                                >
                                                    <X className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
