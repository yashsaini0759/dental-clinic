"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const scrolled = window.scrollY;
            const total = document.documentElement.scrollHeight - window.innerHeight;
            setVisible(scrolled / total >= 0.5);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: 20 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    onClick={scrollToTop}
                    aria-label="Scroll to top"
                    /* right-4 bottom-28 keeps it above the sticky call bar on mobile */
                    className="md:hidden fixed left-4 bottom-6 z-50 w-14 h-14 bg-white/90 backdrop-blur-sm border border-slate-200 text-slate-600 rounded-full flex items-center justify-center shadow-xl hover:bg-sky-50 hover:border-sky-300 hover:text-sky-600 active:scale-90 transition-colors"
                >
                    <ArrowUp size={18} strokeWidth={2.5} />
                </motion.button>
            )}
        </AnimatePresence>
    );
}
