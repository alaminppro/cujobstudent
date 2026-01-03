"use client";

import { Briefcase, Construction } from "lucide-react";

export default function JobManagement() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 animate-in fade-in duration-700">
            <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center">
                <Briefcase className="w-10 h-10 text-primary" />
            </div>
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Job Moderation</h1>
                <p className="text-muted-foreground mt-2 max-w-md mx-auto">
                    This feature is currently under development. Soon you'll be able to review and moderate all job postings on the platform.
                </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold px-4 py-2 bg-muted rounded-full text-muted-foreground">
                <Construction className="w-4 h-4" /> Feature Coming Soon
            </div>
        </div>
    );
}
