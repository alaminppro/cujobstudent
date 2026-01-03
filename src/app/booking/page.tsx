"use client";

import { useState } from "react";
import {
    Calendar, Clock, CreditCard,
    Star, MessageSquare, ShieldCheck,
    ChevronRight, ArrowRight, CheckCircle2
} from "lucide-react";

export default function BookingPage() {
    const [step, setStep] = useState(1);

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <div className="glass p-12 rounded-[3rem] border border-glass-border shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>

                {step === 1 && (
                    <div className="space-y-10">
                        <div>
                            <h1 className="text-3xl font-bold mb-4">Confirm Your Booking</h1>
                            <p className="text-muted-foreground">Review the details for your shift at <span className="text-foreground font-bold">Coastal Coffee</span>.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <div className="flex gap-4 p-5 glass rounded-2xl border-glass-border">
                                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                                        <Calendar className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Date</p>
                                        <p className="font-bold">Monday, Jan 5, 2026</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 p-5 glass rounded-2xl border-glass-border">
                                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                                        <Clock className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Shift Time</p>
                                        <p className="font-bold">10:00 AM - 4:00 PM (6 hours)</p>
                                    </div>
                                </div>
                            </div>

                            <div className="glass p-8 rounded-[2rem] border-glass-border bg-muted/20">
                                <h3 className="font-bold mb-6 flex items-center gap-2">
                                    <CreditCard className="w-5 h-5 text-primary" /> Payment Summary
                                </h3>
                                <div className="space-y-4 text-sm font-medium">
                                    <div className="flex justify-between items-center text-muted-foreground">
                                        <span>Hourly Rate ($18.50 x 6)</span>
                                        <span className="text-foreground">$111.00</span>
                                    </div>
                                    <div className="flex justify-between items-center text-muted-foreground">
                                        <span>Platform Fee</span>
                                        <span className="text-foreground">$5.55</span>
                                    </div>
                                    <div className="h-[1px] bg-border my-4"></div>
                                    <div className="flex justify-between items-center text-xl font-bold">
                                        <span>Total Pay</span>
                                        <span className="text-primary">$116.55</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 flex gap-4 items-center">
                            <ShieldCheck className="w-6 h-6 text-emerald-500 shrink-0" />
                            <p className="text-xs font-medium text-emerald-700">
                                Protected by UniJobs Guarantee. Your pay is securely held and released upon shift completion.
                            </p>
                        </div>

                        <button
                            onClick={() => setStep(2)}
                            className="w-full bg-primary text-white py-5 rounded-3xl font-black text-lg flex items-center justify-center gap-3 hover:scale-[1.02] transition-all shadow-2xl shadow-primary/20"
                        >
                            Confirm & Book Shift <ArrowRight className="w-6 h-6" />
                        </button>
                    </div>
                )}

                {step === 2 && (
                    <div className="text-center py-10 space-y-8">
                        <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-emerald-500/30 animate-in zoom-in duration-500">
                            <CheckCircle2 className="text-white w-12 h-12" />
                        </div>
                        <div>
                            <h2 className="text-4xl font-extrabold mb-4">Shift Confirmed!</h2>
                            <p className="text-muted-foreground text-lg max-w-md mx-auto">
                                You're all set for your shift at Coastal Coffee. We've notified the employer.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                            <button onClick={() => setStep(1)} className="glass px-8 py-4 rounded-2xl font-bold hover:bg-muted/50 transition-all">
                                View Details
                            </button>
                            <button
                                onClick={() => setStep(3)}
                                className="bg-foreground text-background px-8 py-4 rounded-2xl font-bold hover:opacity-90 transition-all"
                            >
                                Go to Dashboard
                            </button>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-12">
                        <div className="text-center">
                            <h2 className="text-3xl font-bold mb-4">Shift Completed!</h2>
                            <p className="text-muted-foreground">Great work at Coastal Coffee. Please leave a review for the employer.</p>
                        </div>

                        <div className="max-w-md mx-auto space-y-10">
                            <div className="text-center">
                                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-4">Rate your experience</p>
                                <div className="flex justify-center gap-2">
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <button key={i} className="p-2 transition-transform hover:scale-125">
                                            <Star className={`w-10 h-10 ${i <= 4 ? 'fill-primary text-primary' : 'text-muted-foreground/30'}`} />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Share your feedback</p>
                                <textarea
                                    rows={4}
                                    placeholder="How was the environment? Was the instruction clear?"
                                    className="w-full glass bg-muted/20 px-6 py-4 rounded-2xl border border-glass-border focus:border-primary outline-none transition-all resize-none font-medium"
                                ></textarea>
                            </div>

                            <button className="w-full bg-primary text-white py-5 rounded-3xl font-black text-lg flex items-center justify-center gap-3 hover:scale-[1.02] transition-all shadow-2xl shadow-primary/20">
                                Submit Review
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
