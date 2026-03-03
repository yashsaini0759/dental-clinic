"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        title: "Dental Implants",
        description: "Permanent, natural-looking tooth replacements with advanced implant technology.",
        image: "/images/services/dental_implants.png",
        tag: "Surgical",
        accent: "from-blue-500 to-sky-600",
    },
    {
        title: "Root Canal Treatment",
        description: "Pain-free root canal procedures with modern rotary endodontics.",
        image: "/images/services/root_canal.png",
        tag: "Restorative",
        accent: "from-sky-500 to-cyan-600",
    },
    {
        title: "Pediatric Dentistry",
        description: "Gentle, child-friendly care designed to make every kid feel comfortable.",
        image: "/images/services/pediatric_dentistry.png",
        tag: "Kids Care",
        accent: "from-emerald-500 to-green-600",
    },
    {
        title: "Cosmetic Dentistry",
        description: "Transform your smile with veneers, bonding, and esthetic treatments.",
        image: "/images/services/cosmetic_dentistry.png",
        tag: "Aesthetic",
        accent: "from-violet-500 to-purple-600",
    },
    {
        title: "Teeth Whitening",
        description: "Professional LED whitening for a brighter, whiter smile in one visit.",
        image: "/images/services/teeth_whitening.png",
        tag: "Cosmetic",
        accent: "from-amber-500 to-yellow-600",
    },
    {
        title: "Dental X-Ray",
        description: "Digital X-rays with minimal radiation for precise diagnosis and planning.",
        image: "/images/services/dental_xray.png",
        tag: "Diagnostic",
        accent: "from-indigo-500 to-blue-600",
    },
    {
        title: "Ortho Treatment",
        description: "Braces and orthodontic solutions for straighter teeth and perfect alignment.",
        image: "/images/services/ortho_treatment.png",
        tag: "Orthodontics",
        accent: "from-rose-500 to-pink-600",
    },
    {
        title: "Skin Laser Treatments",
        description: "Advanced laser for skin rejuvenation, acne scars, and pigmentation removal.",
        image: "/images/services/skin_laser.png",
        tag: "Aesthetic",
        accent: "from-teal-500 to-cyan-600",
    },
    {
        title: "Ultrasonic Scaling",
        description: "Deep gum cleaning to remove tartar and prevent periodontal diseases.",
        image: "/images/services/ultrasonic_scaling.png",
        tag: "Preventive",
        accent: "from-cyan-500 to-sky-600",
    },
    {
        title: "Crown & Bridges",
        description: "Custom-crafted crowns and bridges to restore damaged or missing teeth.",
        image: "/images/services/crown_bridges.png",
        tag: "Restorative",
        accent: "from-orange-500 to-amber-600",
    },
];

export default function ServicesSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current || !cardsRef.current) return;
        const ctx = gsap.context(() => {
            // Header
            gsap.fromTo(
                ".services-header",
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    ease: "power3.out",
                    scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
                }
            );
            // Cards stagger
            gsap.fromTo(
                ".svc-card",
                { opacity: 0, y: 50, scale: 0.95 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.65,
                    stagger: { amount: 0.9, from: "start" },
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: cardsRef.current,
                        start: "top 82%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);


    return (
        <section id="services" ref={sectionRef} className="py-20 md:py-28 bg-slate-50 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-16 -right-32 w-[480px] h-[480px] bg-sky-100/70 rounded-full blur-3xl" />
                <div className="absolute bottom-16 -left-32 w-[380px] h-[380px] bg-blue-100/70 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <div className="services-header text-center mb-12 md:mb-16">
                    <span className="section-tag">
                        <span>⚕️</span> Our Specialities
                    </span>
                    <h2 className="section-title">
                        Comprehensive{" "}
                        <span className="text-sky-500">Healthcare</span> Services
                    </h2>
                    <p className="mt-4 text-slate-500 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
                        From general dentistry to advanced laser skin treatments — all under one roof,
                        delivering the highest quality care with modern technology.
                    </p>
                </div>

                {/* Cards grid */}
                <div
                    ref={cardsRef}
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5"
                >
                    {services.map((service) => (
                        <div
                            key={service.title}
                            className="svc-card group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:shadow-sky-200/50 transition-all duration-500 cursor-pointer"
                        >
                            {/* Image container */}
                            <div className="relative w-full h-[180px] overflow-hidden">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                    loading="lazy"
                                    placeholder="blur"
                                    blurDataURL="data:image/webp;base64,UklGRlwAAABXRUJQVlA4IFAAAACQAQCdASoIAAgAAkA4JYgCdAEO/gHOAADMVAA="
                                />
                                {/* Gradient overlay – always visible at bottom */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                                {/* Tag badge */}
                                <span
                                    className={`absolute top-3 left-3 inline-flex items-center bg-gradient-to-r ${service.accent} text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg`}
                                >
                                    {service.tag}
                                </span>

                                {/* Arrow icon – appears on hover */}
                                <div className="absolute bottom-3 right-3 w-7 h-7 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                                    <ArrowRight size={13} className="text-white" />
                                </div>
                            </div>

                            {/* Text content */}
                            <div className="p-4">
                                <h3 className="font-bold text-slate-800 text-sm leading-snug mb-1.5 group-hover:text-sky-600 transition-colors duration-300">
                                    {service.title}
                                </h3>
                                <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                                    {service.description}
                                </p>

                                {/* Bottom CTA line */}
                                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                                    <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">
                                        Learn more
                                    </span>
                                    <ArrowRight
                                        size={13}
                                        className="text-sky-400 group-hover:translate-x-1 transition-transform duration-300"
                                    />
                                </div>
                            </div>

                            {/* Hover glow border */}
                            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-sky-200/60 transition-all duration-500 pointer-events-none" />
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
