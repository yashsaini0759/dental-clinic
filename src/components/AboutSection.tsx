"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award, Stethoscope, BookOpen, Users } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
    { icon: Award, label: "Regd No", value: "2785", color: "bg-sky-50 text-sky-600" },
    { icon: BookOpen, label: "Qualification", value: "BDS", color: "bg-blue-50 text-blue-600" },
    { icon: Users, label: "Patients Served", value: "5000+", color: "bg-emerald-50 text-emerald-600" },
    { icon: Stethoscope, label: "Experience", value: "12+ Yrs", color: "bg-purple-50 text-purple-600" },
];

export default function AboutSection() {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".about-image",
                { opacity: 0, x: -60 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.9,
                    ease: "power3.out",
                    scrollTrigger: { trigger: ".about-image", start: "top 80%" },
                }
            );
            gsap.fromTo(
                ".about-text > *",
                { opacity: 0, x: 40 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.7,
                    stagger: 0.12,
                    ease: "power3.out",
                    scrollTrigger: { trigger: ".about-text", start: "top 80%" },
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="about" ref={sectionRef} className="py-20 md:py-28 bg-white relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 bg-sky-50 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-60" />
            </div>

            <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
                {/* Section header */}
                <div className="text-center mb-12">
                    <span className="section-tag">
                        <span>👨‍⚕️</span> About the Doctor
                    </span>
                    <h2 className="section-title">
                        Meet <span className="text-sky-500">Dr. Abhinav Dewel</span>
                    </h2>
                </div>

                {/* Main card */}
                <div className="bg-gradient-to-br from-slate-50 to-white border border-slate-100 rounded-3xl overflow-hidden shadow-xl shadow-slate-100">
                    <div className="grid md:grid-cols-2 gap-0">
                        {/* Image side */}
                        <div className="about-image relative bg-gradient-to-br from-sky-500 to-blue-700 flex flex-col items-center justify-center p-10 md:p-14 min-h-[300px] md:min-h-0">
                            {/* Decorative circles */}
                            <div className="absolute top-8 left-8 w-24 h-24 border-2 border-white/20 rounded-full" />
                            <div className="absolute bottom-8 right-8 w-16 h-16 border-2 border-white/15 rounded-full" />

                            {/* Doctor avatar */}
                            <div className="relative z-10 w-36 h-36 md:w-44 md:h-44 bg-white/15 backdrop-blur-sm border-4 border-white/30 rounded-full flex items-center justify-center shadow-2xl">
                                <span className="text-6xl md:text-7xl">👨‍⚕️</span>
                            </div>

                            {/* Name card */}
                            <div className="relative z-10 mt-6 text-center text-white">
                                <h3 className="text-2xl font-bold">Dr. Abhinav Dewel</h3>
                                <p className="text-sky-200 font-medium mt-1">BDS · Regd No. 2785</p>
                                <div className="mt-4 inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                    <span className="text-sm text-white/90">Accepting Patients</span>
                                </div>
                            </div>
                        </div>

                        {/* Text side */}
                        <div className="about-text p-8 md:p-12 flex flex-col justify-center space-y-6">
                            <div>
                                <h4 className="text-xl font-bold text-slate-800 mb-3">
                                    Multispeciality Clinic & Implant Centre
                                </h4>
                                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                                    Dr. Abhinav Dewel brings over a decade of expertise in comprehensive dental and skin
                                    laser treatments to Kashipur. Committed to patient-first care, he combines modern
                                    technology with a gentle approach, ensuring every patient receives the highest
                                    quality treatment in a comfortable and hygienic environment.
                                </p>
                            </div>

                            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                                Whether you need routine dental care, advanced implants, orthodontic treatment, or
                                laser skin rejuvenation — Dr. Dewel's multispeciality practice has you covered with
                                precise diagnostics and personalized treatment plans.
                            </p>

                            {/* Highlight badges */}
                            <div className="grid grid-cols-2 gap-3">
                                {highlights.map(({ icon: Icon, label, value, color }) => (
                                    <div
                                        key={label}
                                        className={`${color} rounded-2xl p-4 flex items-start gap-3`}
                                    >
                                        <Icon size={20} className="mt-0.5 flex-shrink-0" />
                                        <div>
                                            <p className="text-xs font-medium opacity-70">{label}</p>
                                            <p className="font-bold text-base leading-tight">{value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
