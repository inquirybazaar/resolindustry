"use client";

import React from "react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

export default function FloatingGif() {
    return (
        <section className="relative w-full">

            {/* CONTACT BUTTONS */}
            <div className="fixed bottom-2 left-2 md:bottom-6 md:left-4 z-[999] flex flex-col items-start gap-3">

                <a
                    href="tel:+919355804591"
                    aria-label="Call us"
                    className="flex items-center gap-2 rounded-full bg-red-500 py-3 pl-4 pr-5 text-white shadow-lg transition hover:bg-red-600"
                >
                    <FaPhoneAlt size={22} />
                    <span className="text-xs md:text-sm font-semibold">
                        Call Us
                    </span>
                </a>

                <a
                    href="https://wa.me/919355804591"
                    aria-label="Chat on WhatsApp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-full bg-green-500 py-3 pl-4 pr-5 text-white shadow-lg transition hover:bg-green-600"
                >
                    <FaWhatsapp size={26} />
                    <span className="text-xs md:text-sm font-semibold">
                        WhatsApp
                    </span>
                </a>
            </div>

            {/* FLOATING ANIMATED BADGE */}
            <div className="fixed bottom-2 right-2 md:bottom-6 md:right-6 z-[999]">
                <div className="fixed bottom-2 right-2 md:bottom-6 md:right-6 z-[999]">
                    <img
                        src="/resol_badge_compressed.gif"
                        alt="Resol Industries Limited"
                        className="h-25 w-25 md:h-35 md:w-35 object-contain"
                    />
                </div>
            </div>

        </section>
    );
}