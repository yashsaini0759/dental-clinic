"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, X, Menu, ChevronRight } from "lucide-react";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
    { label: "Location", href: "#location" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);

            // Active section detection
            const sections = navLinks.map((l) => l.href.replace("#", ""));
            for (let i = sections.length - 1; i >= 0; i--) {
                const el = document.getElementById(sections[i]);
                if (el && window.scrollY >= el.offsetTop - 100) {
                    setActiveSection(sections[i]);
                    break;
                }
            }
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleNavClick = (href: string) => {
        setMenuOpen(false);
        const id = href.replace("#", "");
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    };

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                        ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-sky-100/50 border-b border-sky-100"
                        : "bg-transparent"
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="flex items-center justify-between h-16 md:h-20">
                        {/* Logo */}
                        <button
                            onClick={() => handleNavClick("#home")}
                            className="flex items-center gap-2 group"
                        >
                            <div className="w-9 h-9 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/30 group-hover:scale-105 transition-transform duration-200">
                                <span className="text-white font-bold text-sm">SD</span>
                            </div>
                            <div className="leading-tight">
                                <div
                                    className={`text-sm font-bold transition-colors duration-300 ${isScrolled ? "text-slate-800" : "text-white"
                                        }`}
                                >
                                    Skin Laser &amp; Dental
                                </div>
                                <div
                                    className={`text-[10px] font-medium transition-colors duration-300 ${isScrolled ? "text-sky-600" : "text-sky-200"
                                        }`}
                                >
                                    Dr. Abhinav Dewel
                                </div>
                            </div>
                        </button>

                        {/* Desktop Nav */}
                        <nav className="hidden md:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <button
                                    key={link.href}
                                    onClick={() => handleNavClick(link.href)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${activeSection === link.href.replace("#", "")
                                            ? "bg-sky-500 text-white shadow-lg shadow-sky-500/30"
                                            : isScrolled
                                                ? "text-slate-600 hover:text-sky-600 hover:bg-sky-50"
                                                : "text-white/80 hover:text-white hover:bg-white/10"
                                        }`}
                                >
                                    {link.label}
                                </button>
                            ))}
                        </nav>

                        {/* Right side */}
                        <div className="flex items-center gap-2">
                            {/* Call button */}
                            <a
                                href="tel:+917017956101"
                                className="pulse-ring flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 shadow-lg shadow-sky-500/30 active:scale-95"
                            >
                                <Phone size={14} strokeWidth={2.5} />
                                <span className="hidden sm:inline">Call Now</span>
                            </a>

                            {/* Hamburger */}
                            <button
                                onClick={() => setMenuOpen(!menuOpen)}
                                className={`md:hidden w-10 h-10 flex items-center justify-center rounded-xl transition-all ${isScrolled ? "text-slate-700 hover:bg-slate-100" : "text-white hover:bg-white/10"
                                    }`}
                                aria-label="Toggle menu"
                            >
                                {menuOpen ? <X size={20} /> : <Menu size={20} />}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {menuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 z-40 md:hidden"
                            onClick={() => setMenuOpen(false)}
                        />
                        {/* Drawer */}
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-white z-50 flex flex-col shadow-2xl md:hidden"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between p-6 border-b border-slate-100">
                                <div>
                                    <p className="font-bold text-slate-800">Navigation</p>
                                    <p className="text-xs text-sky-600">Dr. Abhinav Dewel Clinic</p>
                                </div>
                                <button
                                    onClick={() => setMenuOpen(false)}
                                    className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 active:scale-95 transition-all"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            {/* Links */}
                            <nav className="flex-1 overflow-y-auto py-4">
                                {navLinks.map((link, i) => (
                                    <motion.button
                                        key={link.href}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.06 }}
                                        onClick={() => handleNavClick(link.href)}
                                        className={`w-full flex items-center justify-between px-6 py-4 text-left transition-all ${activeSection === link.href.replace("#", "")
                                                ? "bg-sky-50 text-sky-600 font-semibold"
                                                : "text-slate-700 hover:bg-slate-50 active:bg-slate-100"
                                            }`}
                                    >
                                        <span className="text-base">{link.label}</span>
                                        <ChevronRight size={16} className="text-slate-400" />
                                    </motion.button>
                                ))}
                            </nav>

                            {/* Bottom CTA */}
                            <div className="p-6 border-t border-slate-100 space-y-3">
                                <a
                                    href="tel:+917017956101"
                                    className="flex items-center justify-center gap-2 bg-sky-500 text-white py-4 rounded-2xl font-semibold text-base shadow-lg shadow-sky-500/30 active:scale-95 transition-all"
                                >
                                    <Phone size={18} />
                                    070179 56101
                                </a>
                                <p className="text-xs text-center text-slate-400">
                                    Open: 2:00 PM – 8:30 PM
                                </p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
