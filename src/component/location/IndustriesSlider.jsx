
"use client";

import React from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import {
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    Droplets,
    Cable,
    Footprints,
    PanelsTopLeft,
    Film,
    Factory,
    CheckCircle2,
    Sparkles,
} from "lucide-react";

import "swiper/css";
import { FaWhatsapp } from "react-icons/fa";

const industries = [
    {
        number: "01",
        title: "Pipe & Fittings Manufacturers",
        description:
            "PVC Resin is extensively used in manufacturing rigid PVC pipes and fittings for plumbing, drainage, water distribution and infrastructure applications.",
        applications: [
            "PVC Water Pipes",
            "Plumbing Pipes",
            "Drainage Pipes",
            "Electrical Conduit Pipes",
            "PVC Pipe Fittings",
            "Industrial Piping Products",
        ],
        icon: Droplets,
    },
    {
        number: "02",
        title: "Cable & Wire Manufacturers",
        description:
            "PVC Resin is an important raw material for producing PVC-based compounds used in electrical wire insulation and cable sheathing.",
        applications: [
            "Electrical Wire Insulation",
            "PVC Cable Compounds",
            "Power Cable Sheathing",
            "Flexible Cable Applications",
            "Industrial Wiring Products",
        ],
        icon: Cable,
    },
    {
        number: "03",
        title: "Footwear Manufacturers",
        description:
            "PVC Resin is used in manufacturing slippers, soles, footwear components and other PVC-based products. Grade selection depends on formulation and flexibility requirements.",
        applications: [
            "PVC Slippers",
            "Footwear Soles",
            "Shoe Components",
            "Flexible Footwear Products",
        ],
        icon: Footprints,
    },
    {
        number: "04",
        title: "PVC Panels & Profiles",
        description:
            "PVC Resin supports the production of different PVC panels and profiles for construction, interior decoration and industrial applications.",
        applications: [
            "PVC Wall Panels",
            "Decorative Panels",
            "PVC Profiles",
            "PVC Sections",
            "Interior Application Products",
        ],
        icon: PanelsTopLeft,
    },
    {
        number: "05",
        title: "Films & Sheets Manufacturers",
        description:
            "PVC Resin is used in manufacturing PVC films and sheets for industrial, commercial and packaging-related applications.",
        applications: [
            "PVC Films",
            "Rigid PVC Sheets",
            "Flexible PVC Sheets",
            "Industrial Films",
            "Commercial Applications",
        ],
        icon: Film,
    },
    {
        number: "06",
        title: "Plastic Processing Industries",
        description:
            "Plastic processing businesses require suitable raw materials to maintain production consistency and meet finished product specifications.",
        applications: [
            "PVC Product Processing",
            "Industrial Compounding",
            "Plastic Manufacturing",
            "Custom PVC Formulations",
            "Bulk Raw Material Supply",
        ],
        icon: Factory,
    },
];

export default function IndustriesSlider({ city }) {
    return (
        <section className="relative overflow-hidden bg-[#f7f8fa] py-10 md:py-14">

            {/* Background Decorations */}
            <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#d4a445]/10 blur-[100px]" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#102A43]/5 blur-[100px]" />

            <div className="relative z-10 mx-auto max-w-[1400px] px-5 lg:px-8">

                {/* Section Heading */}
                <div className="mx-auto sm:mb-10 mb-8 max-w-4xl text-center">

                    <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a445]/40 bg-[#d4a445]/10 px-4 py-2">
                        <Sparkles size={15} className="text-[#b8862b]" />
                        <span className="text-xs font-bold uppercase tracking-[2.5px] text-[#b8862b]">
                            Industries We Serve
                        </span>
                    </div>

                    <h2 className="text-3xl font-extrabold leading-tight text-[#081640] sm:text-4xl lg:text-5xl">
                        PVC Resin Supplier for{" "}
                        <span className="bg-gradient-to-r from-[#b8862b] via-[#d4a445] to-[#b8862b] bg-clip-text text-transparent">
                            Multiple Industries
                        </span>{" "}
                        in {city}
                    </h2>

                    {/* <p className="mt-5 text-sm leading-8 text-gray-600 md:text-base">
                        PVC Resin is an essential raw material for several
                        manufacturing industries. It is widely used in
                        producing rigid and flexible PVC products for
                        construction, electrical, infrastructure, footwear
                        and industrial applications.
                    </p> */}

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                        Resol Industries Limited caters to businesses
                        requiring suitable raw materials for different
                        manufacturing processes.
                    </p>

                    <div className="mx-auto mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-[#d4a445] to-transparent" />
                </div>

                {/* Industry Slider */}
                <div className="relative px-2">

                    <Swiper
                        modules={[Navigation, Autoplay]}
                        navigation={{
                            prevEl: ".industry-prev",
                            nextEl: ".industry-next",
                        }}
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        loop={true}
                        spaceBetween={16}
                        slidesPerView={1}
                        breakpoints={{
                            480: {
                                slidesPerView: 1,
                                spaceBetween: 18,
                            },
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            1024: {
                                slidesPerView: 3,
                                spaceBetween: 24,
                            },
                        }}
                    >
                        {industries.map((industry) => {
                            const Icon = industry.icon;

                            return (
                                <SwiperSlide
                                    key={industry.number}
                                    className="h-auto"
                                >
                                    <div className="group relative flex h-full min-h-[490px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_5px_25px_rgba(8,22,64,0.04)] transition-all duration-500 hover:-translate-y-2 hover:border-[#d4a445]/70 hover:shadow-[0_18px_40px_rgba(8,22,64,0.10)] sm:p-5">

                                        {/* Card Top */}
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-extrabold tracking-[2px] text-[#b8862b]">
                                                INDUSTRY {industry.number}
                                            </span>

                                            <div className="h-1 w-10 rounded-full bg-[#d4a445] transition-all duration-500 group-hover:w-16" />
                                        </div>

                                        {/* Icon */}
                                        <div className="mt-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d4a445]/30 bg-gradient-to-br from-[#fff9e9] to-[#f7e8bf] text-[#102A43] transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#081640] group-hover:text-[#f5bd24]">
                                            <Icon size={31} strokeWidth={1.8} />
                                        </div>

                                        {/* Title */}
                                        <h3 className="mt-2 text-xl font-extrabold leading-snug text-[#081640] transition-colors duration-300 group-hover:text-[#b8862b]">
                                            {industry.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="mt-4 text-sm leading-6 text-gray-500">
                                            {industry.description}
                                        </p>

                                        {/* Applications */}
                                        <div className="mt-2 border-t border-gray-100 pt-2">
                                            <h4 className="mb-4 text-[11px] font-extrabold uppercase tracking-[1.5px] text-[#b8862b]">
                                                Common Applications
                                            </h4>

                                            <div className="space-y-3">
                                                {industry.applications.map(
                                                    (application, index) => (
                                                        <div
                                                            key={index}
                                                            className="flex items-start gap-2.5"
                                                        >
                                                            <CheckCircle2
                                                                size={16}
                                                                className="mt-0.5 shrink-0 text-[#b8862b]"
                                                            />

                                                            <span className="text-xs font-medium leading-5 text-gray-600">
                                                                {application}
                                                            </span>
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        </div>

                                        {/* Bottom Link */}
                                        <div className="mt-auto pt-4">
                                            <Link
                                                href="/contact-us"
                                                className="flex items-center justify-between border-t border-gray-100 pt-2 text-sm font-bold text-[#081640] transition-colors duration-300 hover:text-[#b8862b]"
                                            >
                                                Discuss Your Requirement

                                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#081640] text-[#f5bd24] transition-all duration-300 group-hover:bg-[#f5bd24] group-hover:text-[#081640]">
                                                    <ArrowUpRight size={17} />
                                                </span>
                                            </Link>
                                        </div>

                                        {/* Bottom Accent */}
                                        <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#b8862b] via-[#f5bd24] to-[#d4a445] transition-all duration-500 group-hover:w-full" />
                                    </div>
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>

                    {/* Navigation Buttons */}
                    <button
                        type="button"
                        aria-label="Previous industries"
                        className="industry-prev absolute -left-5 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4a445]/50 bg-[#081640] text-[#f5bd24] shadow-lg transition-all duration-300 hover:bg-[#f5bd24] hover:text-[#081640] sm:-left-12 sm:h-12 sm:w-12"
                    >
                        <ChevronLeft size={24} />
                    </button>

                    <button
                        type="button"
                        aria-label="Next industries"
                        className="industry-next absolute -right-5 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4a445]/50 bg-[#081640] text-[#f5bd24] shadow-lg transition-all duration-300 hover:bg-[#f5bd24] hover:text-[#081640] sm:-right-12 sm:h-12 sm:w-12"
                    >
                        <ChevronRight size={24} />
                    </button>

                </div>

                {/* Bottom CTA */}
                <div className="mt-5 overflow-hidden rounded-2xl border border-[#d4a445]/30 bg-[#081640] p-4 shadow-[0_10px_35px_rgba(8,22,64,0.06)] sm:p-6 lg:flex lg:items-center lg:justify-between">

                    <div>
                        <span className="text-xs font-extrabold uppercase tracking-[2px] text-[#b8862b]">
                            Industrial PVC Resin Requirements
                        </span>

                        <h3 className="mt-2 text-xl font-extrabold text-[#fff] sm:text-2xl">
                            Looking for a PVC Resin Supplier in {city}?
                        </h3>

                        <p className="mt-2 text-sm leading-7 text-gray-200">
                            Contact Resol Industries Limited for product
                            details, specifications and bulk pricing.
                        </p>
                    </div>

                    <a
                        href="https://wa.me/919355804591"
                        className="group mt-6 inline-flex shrink-0 items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-[#30bb2e] via-[#29dc3e] to-[#2eec03] px-7 py-3.5 text-sm font-extrabold text-[#fff] shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl lg:mt-0"
                    >
                        <FaWhatsapp size={26} />
                        <span className="text-xs md:text-sm font-semibold">WhatsApp</span>
                    </a>
                </div>

            </div>
        </section>
    );
}
