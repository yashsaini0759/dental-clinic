"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
    {
        name: "Priya Sharma",
        location: "Kashipur",
        rating: 5,
        text: "Dr. Abhinav Dewel is truly exceptional. My root canal treatment was completely painless. The clinic is spotlessly clean and modern. Highly recommend!",
        treatment: "Root Canal Treatment",
        avatar: "PS",
        avatarColor: "bg-gradient-to-br from-pink-400 to-rose-500",
    },
    {
        name: "Rahul Verma",
        location: "Rudrapur",
        rating: 5,
        text: "Got my dental implants done and the results are amazing — feels completely natural. Dr. Dewel explained every step patiently. Best dental doctor in this region!",
        treatment: "Dental Implants",
        avatar: "RV",
        avatarColor: "bg-gradient-to-br from-sky-400 to-blue-500",
    },
    {
        name: "Sunita Bisht",
        location: "Kashipur",
        rating: 5,
        text: "My daughter was scared of dentists, but Dr. Dewel made her feel so comfortable. The staff is very friendly and caring. We will always come back here!",
        treatment: "Pediatric Dentistry",
        avatar: "SB",
        avatarColor: "bg-gradient-to-br from-emerald-400 to-teal-500",
    },
    {
        name: "Arun Joshi",
        location: "Bazpur",
        rating: 5,
        text: "Excellent teeth whitening results! My smile looks years younger. Advanced equipment and a very professional team. Dr. Dewel is highly knowledgeable.",
        treatment: "Teeth Whitening",
        avatar: "AJ",
        avatarColor: "bg-gradient-to-br from-amber-400 to-orange-500",
    },
    {
        name: "Meena Pant",
        location: "Kashipur",
        rating: 5,
        text: "The skin laser treatment gave me incredible results. Clear skin, reduced pigmentation. Very satisfied with Dr. Dewel's expertise. Clean and hygienic clinic.",
        treatment: "Skin Laser Treatment",
        avatar: "MP",
        avatarColor: "bg-gradient-to-br from-violet-400 to-purple-500",
    },
    {
        name: "Deepak Rawat",
        location: "Jaspur",
        rating: 5,
        text: "Crown and bridge work done beautifully. Painless procedure, great follow-up care. Dr. Dewel is very skilled and the rates are very reasonable.",
        treatment: "Crown & Bridges",
        avatar: "DR",
        avatarColor: "bg-gradient-to-br from-cyan-400 to-sky-500",
    },
];

function StarRating({ count }: { count: number }) {
    return (
        <div className="flex items-center gap-0.5">
            {Array.from({ length: count }).map((_, i) => (
                <Star key={i} size={13} className="text-amber-400 fill-amber-400" />
            ))}
        </div>
    );
}

export default function ReviewsSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".reviews-header",
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    ease: "power3.out",
                    scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
                }
            );
            gsap.fromTo(
                ".reviews-track",
                { opacity: 0, x: 50 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.7,
                    ease: "power3.out",
                    scrollTrigger: { trigger: ".reviews-track", start: "top 85%" },
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    // Drag to scroll
    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        let isDown = false;
        let startX = 0;
        let scrollLeft = 0;

        const onDown = (e: MouseEvent) => {
            isDown = true;
            el.style.cursor = "grabbing";
            startX = e.pageX - el.offsetLeft;
            scrollLeft = el.scrollLeft;
        };
        const onUp = () => { isDown = false; el.style.cursor = "grab"; };
        const onMove = (e: MouseEvent) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - el.offsetLeft;
            el.scrollLeft = scrollLeft - (x - startX) * 1.2;
        };

        el.style.cursor = "grab";
        el.addEventListener("mousedown", onDown);
        el.addEventListener("mouseleave", onUp);
        el.addEventListener("mouseup", onUp);
        el.addEventListener("mousemove", onMove);
        return () => {
            el.removeEventListener("mousedown", onDown);
            el.removeEventListener("mouseleave", onUp);
            el.removeEventListener("mouseup", onUp);
            el.removeEventListener("mousemove", onMove);
        };
    }, []);

    const scroll = (dir: "left" | "right") => {
        scrollRef.current?.scrollBy({ left: dir === "right" ? 310 : -310, behavior: "smooth" });
    };

    return (
        <section ref={sectionRef} className="py-20 md:py-24 bg-white relative overflow-hidden">
            {/* BG blobs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-20 -left-20 w-[380px] h-[380px] bg-amber-50/80 rounded-full blur-3xl" />
                <div className="absolute -bottom-20 -right-20 w-[380px] h-[380px] bg-sky-50/80 rounded-full blur-3xl" />
            </div>

            {/* Header */}
            <div className="reviews-header relative max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
                <div>
                    <span className="section-tag">
                        <Star size={13} className="text-amber-500 fill-amber-500" />
                        Patient Reviews
                    </span>
                    <h2 className="section-title">
                        What Our <span className="text-sky-500">Patients Say</span>
                    </h2>
                    <div className="mt-3 inline-flex items-center gap-2 bg-amber-50 border border-amber-100 px-4 py-2 rounded-xl">
                        <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                            ))}
                        </div>
                        <span className="text-amber-700 font-bold text-sm">4.9</span>
                        <span className="text-amber-500 text-xs font-medium">· 200+ Reviews</span>
                    </div>
                </div>

                {/* Arrow controls */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => scroll("left")}
                        aria-label="Scroll left"
                        className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-sky-50 hover:border-sky-200 text-slate-500 hover:text-sky-600 flex items-center justify-center transition-all shadow-sm active:scale-95"
                    >
                        <ChevronLeft size={18} />
                    </button>
                    <button
                        onClick={() => scroll("right")}
                        aria-label="Scroll right"
                        className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:bg-sky-50 hover:border-sky-200 text-slate-500 hover:text-sky-600 flex items-center justify-center transition-all shadow-sm active:scale-95"
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>

            {/* Horizontal scrollable track */}
            <div
                ref={scrollRef}
                className="reviews-track flex gap-4 overflow-x-auto pb-4 px-4 sm:px-6 select-none"
                style={{
                    scrollSnapType: "x mandatory",
                    WebkitOverflowScrolling: "touch",
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                }}
            >
                {/* Left edge spacer */}
                <div className="flex-shrink-0 w-[max(0px,calc((100vw-80rem)/2))]" />

                {reviews.map((review) => (
                    <div
                        key={review.name}
                        style={{ scrollSnapAlign: "start" }}
                        className="flex-shrink-0 w-[280px] sm:w-[300px] bg-white border border-slate-100 hover:border-sky-100 rounded-3xl p-5 shadow-sm hover:shadow-xl hover:shadow-sky-100/50 transition-all duration-300 flex flex-col gap-3"
                    >
                        <div className="flex items-start justify-between">
                            <Quote size={24} className="text-sky-100 fill-sky-100 flex-shrink-0" />
                            <StarRating count={review.rating} />
                        </div>

                        <p className="text-slate-600 text-[13px] leading-relaxed flex-1">
                            "{review.text}"
                        </p>

                        <span className="inline-flex self-start items-center bg-sky-50 text-sky-600 text-[10px] font-bold px-2.5 py-1 rounded-full border border-sky-100">
                            {review.treatment}
                        </span>

                        <div className="flex items-center gap-2.5 pt-2 border-t border-slate-100">
                            <div className={`w-9 h-9 ${review.avatarColor} rounded-full flex items-center justify-center text-white font-bold text-[11px] flex-shrink-0 shadow`}>
                                {review.avatar}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="font-semibold text-slate-800 text-xs truncate">{review.name}</p>
                                <p className="text-slate-400 text-[11px]">{review.location}</p>
                            </div>
                            <div className="flex items-center gap-1 flex-shrink-0">
                                <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                                <span className="text-[10px] text-slate-400">Verified</span>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Right edge spacer */}
                <div className="flex-shrink-0 w-[max(0px,calc((100vw-80rem)/2))]" />
            </div>

            {/* Hide native scrollbar */}
            <style>{`.reviews-track::-webkit-scrollbar { display: none; }`}</style>

            {/* Google CTA */}
            <div className="text-center mt-8 px-4">
                <a
                    href="https://share.google/FRQR4xXtjtmVgfPXU"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-sky-600 text-sm font-semibold px-6 py-3 rounded-full transition-all shadow-sm hover:shadow-md active:scale-95"
                >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    View All Google Reviews
                </a>
            </div>
        </section>
    );
}
