"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, ExternalLink } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function MapSection() {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".map-container",
                { opacity: 0, y: 30, scale: 0.98 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                    },
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="location" ref={sectionRef} className="py-20 md:py-28 bg-slate-50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6">
                {/* Header */}
                <div className="text-center mb-10">
                    <span className="section-tag">
                        <MapPin size={14} className="text-sky-500" /> Find Us
                    </span>
                    <h2 className="section-title">
                        Visit Our <span className="text-sky-500">Clinic</span>
                    </h2>
                    <p className="text-slate-500 mt-3 text-sm sm:text-base max-w-lg mx-auto">
                        Conveniently located near SDM Court, Kashipur. Easy to find, ample parking nearby.
                    </p>
                </div>

                {/* Map card */}
                <div className="map-container bg-white rounded-3xl overflow-hidden shadow-2xl shadow-slate-200/80 border border-slate-100">
                    {/* Address bar */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 sm:p-5 border-b border-slate-100 bg-white">
                        <div className="flex items-start gap-3">
                            <div className="w-9 h-9 bg-sky-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                                <MapPin size={16} className="text-sky-500" />
                            </div>
                            <div>
                                <p className="font-semibold text-slate-800 text-sm">Dr. Abhinav Dewel's Clinic</p>
                                <p className="text-slate-500 text-xs mt-0.5">
                                    SDM Court Road, Japurkhrud, Kashipur, Uttarakhand 244713
                                </p>
                            </div>
                        </div>
                        <a
                            href="https://maps.app.goo.gl/NhSp9q1odoMBohWHA"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-sky-500 hover:text-sky-700 text-sm font-medium transition-colors flex-shrink-0"
                        >
                            Open in Maps <ExternalLink size={13} />
                        </a>
                    </div>

                    {/* Iframe */}
                    <div className="relative w-full h-64 sm:h-80 md:h-[420px]">
                        <iframe
                            src="https://maps.google.com/maps?q=SDM+Court+Road+Japurkhrud+Kashipur+Uttarakhand+244713&output=embed"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Skin Laser & Dental Care Location"
                            className="absolute inset-0"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
