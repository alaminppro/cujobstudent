"use client";

import { Search, Bell, User } from "lucide-react";

export default function AdminTopbar() {
    return (
        <header className="h-20 border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-40 px-8 flex items-center justify-between">
            <div className="max-w-md w-full relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input
                    type="text"
                    placeholder="Search for details..."
                    className="w-full bg-muted border border-transparent focus:border-primary/30 focus:bg-background h-10 pl-10 pr-4 rounded-xl outline-none text-sm transition-all"
                />
            </div>

            <div className="flex items-center gap-6">
                <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-background"></span>
                </button>

                <div className="flex items-center gap-3 pl-6 border-l border-border">
                    <div className="text-right">
                        <p className="text-sm font-bold leading-none">Admin User</p>
                        <p className="text-[10px] text-muted-foreground font-medium uppercase mt-1">Super Admin</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold">
                        AD
                    </div>
                </div>
            </div>
        </header>
    );
}
