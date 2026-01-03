"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Check,
    X,
    Eye,
    Search,
    Filter,
    User,
    Mail,
    GraduationCap,
    Calendar,
    MoreVertical
} from "lucide-react";

export default function StudentVerification() {
    const [students, setStudents] = useState([
        {
            id: 1,
            name: "Alice Thompson",
            email: "alice.t@university.edu",
            dept: "Computer Science",
            year: "3rd Year",
            date: "2024-01-02",
            avatar: "AT"
        },
        {
            id: 2,
            name: "Robert Wilson",
            email: "r.wilson@university.edu",
            dept: "Mechanical Eng.",
            year: "4th Year",
            date: "2024-01-01",
            avatar: "RW"
        },
        {
            id: 3,
            name: "Elena Rodriguez",
            email: "elena.r@university.edu",
            dept: "Business Admin.",
            year: "2nd Year",
            date: "2024-01-01",
            avatar: "ER"
        },
        {
            id: 4,
            name: "James Chen",
            email: "j.chen@university.edu",
            dept: "Data Science",
            year: "1st Year",
            date: "2023-12-31",
            avatar: "JC"
        },
    ]);

    const removeStudent = (id: number) => {
        setStudents(students.filter(s => s.id !== id));
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Student Verification</h1>
                    <p className="text-muted-foreground mt-1">Review and approve student profile requests from the university.</p>
                </div>
                <div className="flex gap-3">
                    <button className="glass px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-muted transition-all">
                        <Filter className="w-4 h-4" /> Filter
                    </button>
                    <button className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-all flex items-center gap-2">
                        History
                    </button>
                </div>
            </div>

            <div className="glass overflow-hidden rounded-[2.5rem] border border-glass-border">
                <div className="p-6 border-b border-glass-border flex items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search students..."
                            className="w-full bg-muted/50 border-none h-10 pl-10 pr-4 rounded-xl text-sm outline-none focus:ring-1 ring-primary/30 transition-all"
                        />
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-lg">
                        <Check className="w-3 h-3 text-emerald-500" /> {students.length} Pending Requests
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-muted/30">
                                <th className="px-8 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Student</th>
                                <th className="px-8 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Academic Info</th>
                                <th className="px-8 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Submitted</th>
                                <th className="px-8 py-4 text-xs font-bold text-muted-foreground uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-glass-border">
                            <AnimatePresence mode="popLayout">
                                {students.map((student) => (
                                    <motion.tr
                                        key={student.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="group hover:bg-muted/20 transition-colors"
                                    >
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center font-bold text-primary group-hover:scale-110 transition-transform">
                                                    {student.avatar}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold group-hover:text-primary transition-colors">{student.name}</p>
                                                    <p className="text-xs text-muted-foreground flex items-center gap-1"><Mail className="w-3 h-3" /> {student.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="space-y-1">
                                                <p className="text-sm font-medium flex items-center gap-1.5">
                                                    <GraduationCap className="w-4 h-4 text-muted-foreground" /> {student.dept}
                                                </p>
                                                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">{student.year}</p>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5">
                                            <p className="text-sm font-medium flex items-center gap-1.5">
                                                <Calendar className="w-4 h-4 text-muted-foreground" /> {student.date}
                                            </p>
                                        </td>
                                        <td className="px-8 py-5">
                                            <div className="flex items-center justify-end gap-2">
                                                <button className="p-2 rounded-lg hover:bg-muted text-muted-foreground transition-all" title="View Details">
                                                    <Eye className="w-5 h-5" />
                                                </button>
                                                <button
                                                    onClick={() => removeStudent(student.id)}
                                                    className="p-2 rounded-lg hover:bg-emerald-500/10 text-emerald-500 transition-all"
                                                    title="Approve Profile"
                                                >
                                                    <Check className="w-5 h-5" />
                                                </button>
                                                <button
                                                    onClick={() => removeStudent(student.id)}
                                                    className="p-2 rounded-lg hover:bg-red-500/10 text-red-500 transition-all"
                                                    title="Reject Profile"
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
