
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import {
    FlaskConical,
    Layers3,
    Package,
    Weight,
    Factory,
    Boxes,
    Globe2,
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    CheckCircle2,
    Sparkles,
} from "lucide-react";

import "swiper/css";
import EnquiryPopup from "../layout/EnquiryPopup";

const features = [
    {
        number: "01",
        title: "Suspension Grade PVC Resin",
        description:
            "Quality suspension grade PVC resin for diverse industrial and manufacturing requirements.",
        icon: FlaskConical,
    },
    {
        number: "02",
        title: "Multiple K Values",
        description:
            "Available in K Values 57, 67 and 70 to support different processing and formulation needs.",
        icon: Layers3,
    },
    {
        number: "03",
        title: "Fine Powder Form",
        description:
            "PVC resin supplied in powder form for suitable industrial processing applications.",
        icon: Sparkles,
    },
    {
        number: "04",
        title: "25 KG Packaging",
        description:
            "Convenient 25 KG packaging for handling, storage and procurement requirements.",
        icon: Package,
    },
    {
        number: "05",
        title: "Industrial Applications",
        description:
            "Suitable for applications across PVC pipes, cables, footwear, panels, films and sheets.",
        icon: Factory,
    },
    {
        number: "06",
        title: "Bulk Procurement Support",
        description:
            "Business-focused sourcing and supply support for wholesalers and industrial buyers.",
        icon: Boxes,
    },
    {
        number: "07",
        title: "Importing & Distribution Experience",
        description:
            "Over 20 years of industry experience in PVC resin importing and distribution.",
        icon: Globe2,
    },
];

export default function WhyChooseUs({ city }) {
    const [quoteOpen, setQuoteOpen] = useState(false);
    return (
        <section className="relative overflow-hidden bg-[#081640] py-10 md:py-12">

            {/* Background Effects */}
            <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#d4a445]/10 blur-[120px]" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#13287a]/30 blur-[120px]" />

            <div className="relative z-10 mx-auto max-w-[1400px] px-5 lg:px-8">
                {/* Heading */}
                <div className="sm:mb-10 mb-8 text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a445]/40 bg-[#d4a445]/10 px-4 py-2">
                        <CheckCircle2 size={15} className="text-[#f5bd24]" />
                        <span className="text-xs font-bold uppercase tracking-[2.5px] text-[#f7e08a]">
                            Why Choose Resol Industries
                        </span>
                    </div>

                    <h2 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                        Why Choose Our{" "}
                        <span className="bg-gradient-to-r from-[#f7e08a] via-[#f5bd24] to-[#b8862b] bg-clip-text text-transparent">
                            PVC Resin Supply
                        </span>{" "}
                        Solutions?
                    </h2>

                    <div className="mx-auto mt-2 h-[2px] w-24 bg-gradient-to-r from-transparent via-[#f5bd24] to-transparent" />
                </div>

                {/* Slider */}
                <div className="relative px-4">

                    <Swiper
                        modules={[Navigation, Autoplay]}
                        navigation={{
                            prevEl: ".why-prev",
                            nextEl: ".why-next",
                        }}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        loop={true}
                        spaceBetween={14}
                        slidesPerView={1}
                        breakpoints={{
                            480: {
                                slidesPerView: 1,
                                spaceBetween: 16,
                            },
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 18,
                            },
                            768: {
                                slidesPerView: 3,
                                spaceBetween: 20,
                            },
                            1024: {
                                slidesPerView: 4,
                                spaceBetween: 20,
                            },
                        }}
                    >
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <SwiperSlide key={feature.number} className="h-auto">
                                    <div className="group relative flex h-full min-h-[265px] flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.06] p-5 transition-all duration-500 hover:-translate-y-2 hover:border-[#d4a445]/70 hover:bg-white/[0.10] sm:p-6">

                                        {/* Top Number */}
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-bold tracking-[2px] text-[#d4a445]">
                                                {feature.number}
                                            </span>

                                            <span className="text-[10px] font-bold uppercase tracking-widest text-white/30">
                                                Resol
                                            </span>
                                        </div>

                                        {/* Icon */}
                                        <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-xl border border-[#d4a445]/40 bg-gradient-to-br from-[#d4a445]/20 to-[#f5bd24]/5 text-[#f5bd24] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#f5bd24] group-hover:text-[#081640]">
                                            <Icon size={28} strokeWidth={1.8} />
                                        </div>

                                        {/* Content */}
                                        <h3 className="mt-5 text-lg font-bold leading-snug text-white transition-colors duration-300 group-hover:text-[#f7e08a]">
                                            {feature.title}
                                        </h3>

                                        <p className="mt-3 flex-1 text-sm leading-7 text-gray-400">
                                            {feature.description}
                                        </p>

                                        {/* Bottom Accent */}
                                        <div className="mt-5 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#f5bd24] to-transparent transition-all duration-500 group-hover:w-full" />

                                        {/* Decorative Circle */}
                                        <div className="pointer-events-none absolute -bottom-10 -right-10 h-28 w-28 rounded-full border border-[#d4a445]/10 transition-transform duration-700 group-hover:scale-150" />
                                    </div>
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>

                    {/* Navigation */}
                    <button
                        type="button"
                        aria-label="Previous feature"
                        className="why-prev absolute -left-5 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4a445]/50 bg-[#102A43] text-[#f5bd24] shadow-lg transition-all hover:bg-[#f5bd24] hover:text-[#081640] sm:-left-5 sm:h-11 sm:w-11"
                    >
                        <ChevronLeft size={23} />
                    </button>

                    <button
                        type="button"
                        aria-label="Next feature"
                        className="why-next absolute -right-5 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4a445]/50 bg-[#102A43] text-[#f5bd24] shadow-lg transition-all hover:bg-[#f5bd24] hover:text-[#081640] sm:-right-5 sm:h-11 sm:w-11"
                    >
                        <ChevronRight size={23} />
                    </button>
                </div>

                {/* CTA */}
                <div className="mt-8 rounded-2xl border border-[#d4a445]/30 bg-gradient-to-r from-[#102A43] via-[#13285b] to-[#102A43] px-6 py-8 text-center shadow-2xl shadow-black/20 sm:px-10 lg:flex lg:items-center lg:justify-between lg:text-left">

                    <div>
                        <p className="text-xs font-bold uppercase tracking-[2.5px] text-[#f5bd24]">
                            Looking for PVC Resin in {city}?
                        </p>

                        <h3 className="mt-2 text-xl font-extrabold text-white sm:text-2xl">
                            Get Product Details & Bulk Pricing
                        </h3>

                        <p className="mt-2 text-sm text-gray-300">
                            Connect with Resol Industries Limited for your
                            business requirements.
                        </p>
                    </div>

                    <button onClick={() => setQuoteOpen(true)}
                        className="group mt-6 inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-gradient-to-r from-[#f5bd24] to-[#d4a445] px-7 py-3.5 text-sm font-extrabold text-[#081640] shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-[#f5bd24]/20 lg:mt-0"
                    >
                        Contact Us
                        <ArrowRight
                            size={18}
                            className="transition-transform group-hover:translate-x-1"
                        />
                    </button>
                </div>

            </div>

            <EnquiryPopup
                open={quoteOpen}
                onClose={() => setQuoteOpen(false)}
            />
        </section>
    );
}
