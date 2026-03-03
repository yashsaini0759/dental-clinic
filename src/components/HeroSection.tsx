"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Phone, ChevronDown, Shield, Star, Award } from "lucide-react";
import { gsap } from "gsap";

const floatingIcons = [
    { icon: "🦷", top: "15%", left: "8%", delay: 0 },
    { icon: "💉", top: "20%", right: "10%", delay: 1 },
    { icon: "🔬", bottom: "30%", left: "5%", delay: 2 },
    { icon: "✨", top: "60%", right: "8%", delay: 0.5 },
    { icon: "🩺", bottom: "20%", right: "15%", delay: 1.5 },
];

const trustBadges = [
    { icon: Shield, label: "Safe & Hygienic" },
    { icon: Star, label: "5★ Patient Care" },
    { icon: Award, label: "Certified Expert" },
];

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".hero-content > *",
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out", delay: 0.2 }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const scrollToServices = () => {
        document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            id="home"
            ref={containerRef}
            className="relative min-h-screen hero-gradient flex items-center overflow-hidden pt-16"
        >
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-3xl" />
                {/* Grid pattern */}
                <div
                    className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle, white 1px, transparent 1px)",
                        backgroundSize: "30px 30px",
                    }}
                />
            </div>

            {/* Floating medical icons */}
            <div className="absolute inset-0 pointer-events-none">
                {floatingIcons.map((item, i) => (
                    <div
                        key={i}
                        className={`absolute text-2xl md:text-3xl opacity-20 ${i % 3 === 0
                            ? "float-anim"
                            : i % 3 === 1
                                ? "float-anim-delay-1"
                                : "float-anim-delay-2"
                            }`}
                        style={{
                            top: item.top,
                            left: (item as any).left,
                            right: (item as any).right,
                            bottom: (item as any).bottom,
                        }}
                    >
                        {item.icon}
                    </div>
                ))}
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-20 text-center">
                <div className="hero-content space-y-6">
                    {/* Tag */}
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-sky-200 text-xs sm:text-sm font-medium px-4 py-2 rounded-full">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        Now Accepting Appointments · Kashipur, Uttarakhand
                    </div>

                    {/* Headline */}
                    <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
                        Advanced{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-cyan-300">
                            Skin Laser
                        </span>{" "}
                        &amp;{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
                            Dental Care
                        </span>
                        <br className="hidden sm:block" /> in Kashipur
                    </h1>

                    {/* Subtext */}
                    <p className="text-base sm:text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
                        Safe. Painless. Modern Technology. Trusted Care.
                        <br className="hidden sm:block" />
                        <span className="text-sky-300 font-medium">
                            Dr. Abhinav Dewel
                        </span>{" "}
                        – Multispeciality Clinic & Implant Centre
                    </p>

                    {/* Buttons */}
                    <div className="flex items-center justify-center pt-2">
                        <a
                            href="tel:+917017956101"
                            className="pulse-ring btn-primary flex items-center justify-center gap-2 text-base bg-white text-sky-700 hover:bg-sky-50 shadow-xl shadow-sky-500/20 px-8 py-4"
                        >
                            <Phone size={20} />
                            Call Now · 070179 56101
                        </a>
                    </div>

                    {/* Trust badges */}
                    <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-4">
                        {trustBadges.map(({ icon: Icon, label }) => (
                            <div
                                key={label}
                                className="flex items-center gap-2 bg-white/8 backdrop-blur-sm border border-white/10 px-3 sm:px-4 py-2 rounded-full"
                            >
                                <Icon size={14} className="text-sky-300" />
                                <span className="text-white/70 text-xs sm:text-sm font-medium">
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Scroll indicator */}
                <button
                    onClick={scrollToServices}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 hover:text-white/70 transition-colors group"
                >
                    <span className="text-xs font-medium tracking-widest uppercase">
                        Explore
                    </span>
                    <ChevronDown size={20} className="scroll-bounce" />
                </button>
            </div>

            {/* Bottom wave */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z"
                        fill="#f8faff"
                    />
                </svg>
            </div>
        </section>
    );
}
