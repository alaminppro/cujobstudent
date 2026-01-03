"use client";

import { useState } from "react";
import {
    Send, Paperclip, MoreVertical,
    Search, Smile, Phone, Video,
    ChevronLeft, CheckCheck
} from "lucide-react";

export default function MessagesPage() {
    const [activeChat, setActiveChat] = useState(1);
    const [message, setMessage] = useState("");

    const chats = [
        { id: 1, name: "Tom (TechFlow)", lastMsg: "See you on Monday!", time: "10:30 AM", unread: 0, avatar: "T" },
        { id: 2, name: "Sarah (NSU Library)", lastMsg: "Are you available for a quick call?", time: "Yesterday", unread: 2, avatar: "S" },
        { id: 3, name: "Mike (Event Staffing)", lastMsg: "The contract is attached.", time: "Tue", unread: 0, avatar: "M" },
    ];

    return (
        <div className="max-w-7xl mx-auto px-6 py-6 h-[calc(100vh-120px)] flex flex-col">
            <div className="flex-grow flex glass rounded-[2.5rem] overflow-hidden border border-glass-border">
                {/* Sidebar */}
                <div className="w-full md:w-80 border-r border-glass-border flex flex-col bg-muted/10">
                    <div className="p-6">
                        <h2 className="text-2xl font-bold mb-6">Messages</h2>
                        <div className="relative flex items-center">
                            <Search className="absolute left-3 w-4 h-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search conversations..."
                                className="w-full bg-muted/40 border border-glass-border pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none focus:border-primary transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex-grow overflow-y-auto">
                        {chats.map(chat => (
                            <div
                                key={chat.id}
                                onClick={() => setActiveChat(chat.id)}
                                className={`flex items-center gap-4 p-5 cursor-pointer transition-all border-l-4 ${activeChat === chat.id ? 'bg-primary/5 border-primary shadow-inner' : 'border-transparent hover:bg-muted/30'}`}
                            >
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center font-bold text-primary shrink-0">
                                    {chat.avatar}
                                </div>
                                <div className="flex-grow min-w-0">
                                    <div className="flex justify-between items-baseline mb-0.5">
                                        <h4 className="font-bold text-sm truncate">{chat.name}</h4>
                                        <span className="text-[10px] text-muted-foreground font-medium">{chat.time}</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground truncate leading-relaxed">{chat.lastMsg}</p>
                                </div>
                                {chat.unread > 0 && (
                                    <div className="w-5 h-5 bg-primary text-white rounded-full flex items-center justify-center text-[10px] font-bold">
                                        {chat.unread}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Window */}
                <div className="hidden md:flex flex-grow flex-col">
                    {/* Chat Header */}
                    <div className="p-6 border-b border-glass-border flex items-center justify-between bg-background/30">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center font-bold text-primary">
                                {chats.find(c => c.id === activeChat)?.avatar}
                            </div>
                            <div>
                                <h3 className="font-bold">{chats.find(c => c.id === activeChat)?.name}</h3>
                                <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider">Online</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="p-2.5 hover:bg-muted rounded-xl transition-colors text-muted-foreground"><Phone size={20} /></button>
                            <button className="p-2.5 hover:bg-muted rounded-xl transition-colors text-muted-foreground"><Video size={20} /></button>
                            <button className="p-2.5 hover:bg-muted rounded-xl transition-colors text-muted-foreground"><MoreVertical size={20} /></button>
                        </div>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-grow p-8 overflow-y-auto space-y-6 bg-[url('/dots.svg')] bg-fixed">
                        <div className="flex justify-center">
                            <span className="text-[10px] font-bold text-muted-foreground bg-muted/50 px-3 py-1 rounded-full uppercase tracking-widest">Today</span>
                        </div>

                        {/* Recipient Message */}
                        <div className="flex items-start gap-3 max-w-[80%]">
                            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground mt-1">T</div>
                            <div className="space-y-1">
                                <div className="glass p-4 rounded-2xl rounded-tl-none border-glass-border">
                                    <p className="text-sm leading-relaxed text-foreground/90">
                                        Hi Sarah! We reviewed your application for the Brand Ambassador role. Your profile looks great, especially your experience with social media.
                                    </p>
                                </div>
                                <span className="text-[10px] text-muted-foreground px-1">10:24 AM</span>
                            </div>
                        </div>

                        {/* My Message */}
                        <div className="flex items-start flex-row-reverse gap-3 max-w-[80%] ml-auto">
                            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-xs font-bold text-white mt-1">S</div>
                            <div className="space-y-1 items-end flex flex-col">
                                <div className="bg-primary p-4 rounded-2xl rounded-tr-none text-white shadow-lg shadow-primary/20">
                                    <p className="text-sm leading-relaxed">
                                        Thank you, Tom! I'm very excited about the opportunity. When would be a good time to discuss the details?
                                    </p>
                                </div>
                                <div className="flex items-center gap-1.5 px-1">
                                    <span className="text-[10px] text-muted-foreground">10:28 AM</span>
                                    <CheckCheck size={12} className="text-primary" />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 max-w-[80%]">
                            <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground mt-1">T</div>
                            <div className="space-y-1">
                                <div className="glass p-4 rounded-2xl rounded-tl-none border-glass-border">
                                    <p className="text-sm leading-relaxed text-foreground/90">
                                        Monday at 10:00 AM works for me. Does that fit your schedule?
                                    </p>
                                </div>
                                <span className="text-[10px] text-muted-foreground px-1">10:29 AM</span>
                            </div>
                        </div>
                    </div>

                    {/* Input Area */}
                    <div className="p-6 border-t border-glass-border bg-background/30">
                        <div className="glass flex items-center gap-3 p-2 rounded-2xl border-glass-border shadow-xl focus-within:border-primary/50 transition-all">
                            <button className="p-2.5 hover:bg-muted rounded-xl transition-colors text-muted-foreground shrink-0"><Paperclip size={20} /></button>
                            <input
                                type="text"
                                placeholder="Type your message..."
                                className="w-full bg-transparent border-none outline-none py-2 text-sm"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                            />
                            <button className="p-2.5 hover:bg-muted rounded-xl transition-colors text-muted-foreground shrink-0"><Smile size={20} /></button>
                            <button className="bg-primary text-white p-2.5 rounded-xl font-bold hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20 shrink-0">
                                <Send size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
