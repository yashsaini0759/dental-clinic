"use client";
import { Phone, MapPin, Mail, Clock, MessageCircle } from "lucide-react";

const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About Doctor", href: "#about" },
    { label: "Contact", href: "#contact" },
    { label: "Location", href: "#location" },
];

const services = [
    "Dental Implants",
    "Root Canal Treatment",
    "Cosmetic Dentistry",
    "Skin Laser Treatments",
    "Teeth Whitening",
    "Crown & Bridges",
];

const handleScroll = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white pt-16 pb-24 md:pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
                    {/* Brand */}
                    <div className="sm:col-span-2 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/30">
                                <span className="text-white font-bold text-sm">SD</span>
                            </div>
                            <div>
                                <p className="font-bold text-white leading-tight">Skin Laser & Dental</p>
                                <p className="text-sky-400 text-xs">Dr. Abhinav Dewel</p>
                            </div>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed mb-5">
                            Multispeciality Clinic & Implant Centre. Providing advanced dental & skin laser care
                            in Kashipur with modern technology and trusted expertise.
                        </p>
                        <div className="flex items-center gap-3">
                            <a
                                href="https://wa.me/917017956101"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 bg-green-500/20 hover:bg-green-500 border border-green-500/30 hover:border-green-500 text-green-400 hover:text-white rounded-xl flex items-center justify-center transition-all"
                                aria-label="WhatsApp"
                            >
                                <MessageCircle size={15} />
                            </a>
                            <a
                                href="tel:+917017956101"
                                className="w-9 h-9 bg-sky-500/20 hover:bg-sky-500 border border-sky-500/30 hover:border-sky-500 text-sky-400 hover:text-white rounded-xl flex items-center justify-center transition-all"
                                aria-label="Call"
                            >
                                <Phone size={15} />
                            </a>
                            <a
                                href="mailto:abhinav.dewel@gmail.com"
                                className="w-9 h-9 bg-violet-500/20 hover:bg-violet-500 border border-violet-500/30 hover:border-violet-500 text-violet-400 hover:text-white rounded-xl flex items-center justify-center transition-all"
                                aria-label="Email"
                            >
                                <Mail size={15} />
                            </a>
                        </div>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                            Quick Links
                        </h4>
                        <ul className="space-y-2.5">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <button
                                        onClick={() => handleScroll(link.href)}
                                        className="text-slate-400 hover:text-sky-400 text-sm transition-colors text-left"
                                    >
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                            Our Services
                        </h4>
                        <ul className="space-y-2.5">
                            {services.map((s) => (
                                <li key={s} className="text-slate-400 text-sm">
                                    {s}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact info */}
                    <div>
                        <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                            Contact Info
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-sm">
                                <MapPin size={15} className="text-sky-400 mt-0.5 flex-shrink-0" />
                                <span className="text-slate-400 leading-relaxed">
                                    SDM Court Road, Japurkhrud,
                                    <br />
                                    Kashipur, Uttarakhand 244713
                                </span>
                            </li>
                            <li className="flex items-center gap-3 text-sm">
                                <Phone size={15} className="text-sky-400 flex-shrink-0" />
                                <a
                                    href="tel:+917017956101"
                                    className="text-slate-400 hover:text-sky-400 transition-colors"
                                >
                                    +91 70179 56101
                                </a>
                            </li>
                            <li className="flex items-center gap-3 text-sm">
                                <Mail size={15} className="text-sky-400 flex-shrink-0" />
                                <a
                                    href="mailto:abhinav.dewel@gmail.com"
                                    className="text-slate-400 hover:text-sky-400 transition-colors break-all"
                                >
                                    abhinav.dewel@gmail.com
                                </a>
                            </li>
                            <li className="flex items-start gap-3 text-sm">
                                <Clock size={15} className="text-sky-400 mt-0.5 flex-shrink-0" />
                                <div className="text-slate-400">
                                    <p className="font-medium text-slate-300">Mon – Sun</p>
                                    <p>2:00 PM – 8:30 PM</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
                    <p className="text-slate-500 text-xs text-center sm:text-left">
                        © {new Date().getFullYear()} Skin Laser & Dental Care – Dr. Abhinav Dewel. All rights
                        reserved.
                    </p>
                    <p className="text-slate-600 text-xs">
                        BDS · Regd. No. 2785 · Kashipur, Uttarakhand
                    </p>
                </div>
            </div>
        </footer>
    );
}
