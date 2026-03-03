"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    Phone,
    MapPin,
    Mail,
    Copy,
    Check,
    MessageCircle,
    Clock,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!sectionRef.current) return;
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".contact-card",
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.6,
                    stagger: 0.12,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%",
                    },
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const handleCopy = () => {
        navigator.clipboard.writeText("+91 70179 56101");
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    return (
        <section
            id="contact"
            ref={sectionRef}
            className="py-20 md:py-28 relative overflow-hidden"
            style={{
                background: "linear-gradient(135deg, #0c1a5e 0%, #0a2d6b 40%, #0284c7 100%)",
            }}
        >
            {/* BG decoration */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-sky-400/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-3xl" />
                <div
                    className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                        backgroundSize: "30px 30px",
                    }}
                />
            </div>

            <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <div className="text-center mb-12">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-sky-200 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
                        📞 Get In Touch
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                        Book Your Appointment Today
                    </h2>
                    <p className="text-white/60 mt-3 text-sm sm:text-base max-w-xl mx-auto">
                        Reach us via call, WhatsApp, or email — we're here to help you achieve
                        a healthier smile and skin.
                    </p>
                </div>

                {/* Cards grid */}
                <div className="grid md:grid-cols-3 gap-4 mb-8">
                    {/* Phone card */}
                    <div className="contact-card bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-6 flex flex-col items-center text-center gap-4 hover:bg-white/15 transition-all group">
                        <div className="w-14 h-14 bg-sky-500 rounded-2xl flex items-center justify-center shadow-lg shadow-sky-500/40 group-hover:scale-110 transition-transform">
                            <Phone size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1">
                                Call Us
                            </p>
                            <a
                                href="tel:+917017956101"
                                className="text-white font-bold text-lg hover:text-sky-300 transition-colors"
                            >
                                070179 56101
                            </a>
                            <p className="text-white/50 text-xs mt-0.5">+91 70179 56101</p>
                        </div>
                        <div className="flex gap-2 w-full">
                            <a
                                href="tel:+917017956101"
                                className="flex-1 flex items-center justify-center gap-1.5 bg-sky-500 hover:bg-sky-400 text-white py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95"
                            >
                                <Phone size={14} /> Call Now
                            </a>
                            <button
                                onClick={handleCopy}
                                className="w-11 flex items-center justify-center bg-white/15 hover:bg-white/25 text-white rounded-xl transition-all active:scale-95"
                                title="Copy number"
                            >
                                {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                            </button>
                        </div>
                    </div>

                    {/* Address card */}
                    <div className="contact-card bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-6 flex flex-col items-center text-center gap-4 hover:bg-white/15 transition-all group">
                        <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/40 group-hover:scale-110 transition-transform">
                            <MapPin size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1">
                                Our Location
                            </p>
                            <p className="text-white font-semibold text-sm leading-snug">
                                SDM Court Road,
                                <br />
                                Japurkhrud, Kashipur
                            </p>
                            <p className="text-white/50 text-xs mt-1">Uttarakhand 244713</p>
                        </div>
                        <a
                            href="https://maps.app.goo.gl/NhSp9q1odoMBohWHA"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full flex items-center justify-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-white py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95"
                        >
                            <MapPin size={14} /> Get Directions
                        </a>
                    </div>

                    {/* Email + WhatsApp card */}
                    <div className="contact-card bg-white/10 backdrop-blur-xl border border-white/15 rounded-3xl p-6 flex flex-col items-center text-center gap-4 hover:bg-white/15 transition-all group">
                        <div className="w-14 h-14 bg-violet-500 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/40 group-hover:scale-110 transition-transform">
                            <Mail size={24} className="text-white" />
                        </div>
                        <div>
                            <p className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1">
                                Email Us
                            </p>
                            <a
                                href="mailto:abhinav.dewel@gmail.com"
                                className="text-white font-semibold text-sm hover:text-violet-300 transition-colors break-all"
                            >
                                abhinav.dewel@gmail.com
                            </a>
                        </div>
                        <div className="flex gap-2 w-full">
                            <a
                                href="mailto:abhinav.dewel@gmail.com"
                                className="flex-1 flex items-center justify-center gap-1.5 bg-violet-500 hover:bg-violet-400 text-white py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95"
                            >
                                <Mail size={14} /> Email
                            </a>
                            <a
                                href="https://wa.me/917017956101?text=Hello%20Dr.%20Abhinav%20Dewel,%20I%20would%20like%20to%20book%20an%20appointment."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center gap-1.5 bg-green-500 hover:bg-green-400 text-white py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95"
                            >
                                <MessageCircle size={14} /> WhatsApp
                            </a>
                        </div>
                    </div>
                </div>

                {/* Hours banner */}
                <div className="contact-card bg-white/8 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
                    <div className="w-12 h-12 bg-amber-500/20 border border-amber-400/30 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Clock size={22} className="text-amber-300" />
                    </div>
                    <div>
                        <p className="text-white/60 text-xs font-medium uppercase tracking-wider">
                            Working Hours
                        </p>
                        <p className="text-white font-bold text-base">
                            Monday – Sunday: 2:00 PM – 8:30 PM
                        </p>
                    </div>
                    <div className="hidden sm:block w-px h-10 bg-white/10" />
                    <a
                        href="https://wa.me/917017956101?text=Hello%20Dr.%20Abhinav%20Dewel,%20I%20would%20like%20to%20book%20an%20appointment."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-green-500 hover:bg-green-400 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all active:scale-95 flex-shrink-0 shadow-lg shadow-green-500/30"
                    >
                        <MessageCircle size={16} />
                        WhatsApp Us
                    </a>
                </div>
            </div>
        </section>
    );
}
