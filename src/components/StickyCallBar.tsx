"use client";
import { Phone, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function FloatingButtons() {
    return (
        <div className="fixed right-4 bottom-6 z-50 flex flex-col items-center gap-3">
            {/* Call Now */}
            <motion.a
                href="tel:+917017956101"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                className="group relative w-14 h-14 bg-sky-500 hover:bg-sky-600 rounded-full flex items-center justify-center shadow-xl shadow-sky-500/40 pulse-ring"
                aria-label="Call Now"
            >
                <Phone size={22} className="text-white" strokeWidth={2.5} />
                {/* Tooltip */}
                <span className="absolute right-16 whitespace-nowrap bg-slate-900/90 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    Call Now
                </span>
            </motion.a>

            {/* WhatsApp */}
            <motion.a
                href="https://wa.me/917017956101?text=Hello%20Dr.%20Abhinav%20Dewel,%20I%20would%20like%20to%20book%20an%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                className="group relative w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-xl shadow-green-500/40"
                aria-label="WhatsApp"
            >
                <MessageCircle size={22} className="text-white" strokeWidth={2.5} />
                {/* Tooltip */}
                <span className="absolute right-16 whitespace-nowrap bg-slate-900/90 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    WhatsApp
                </span>
            </motion.a>
        </div>
    );
}
