
"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import {
    Layers3,
    FileText,
    Factory,
    PackageCheck,
    Truck,
    Handshake,
    ArrowUpRight,
} from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const factors = [
    {
        number: "01",
        icon: Layers3,
        title: "Product Grade Availability",
        description:
            "Check whether the supplier offers the required PVC Resin grade and K Value for your manufacturing application.",
    },
    {
        number: "02",
        icon: FileText,
        title: "Technical Specifications",
        description:
            "Review the technical data sheet and relevant product parameters before confirming your order.",
    },
    {
        number: "03",
        icon: Factory,
        title: "Application Suitability",
        description:
            "Ensure the selected resin is suitable for your manufacturing process and intended finished product.",
    },
    {
        number: "04",
        icon: PackageCheck,
        title: "Packaging & Handling",
        description:
            "Consider packaging specifications, storage conditions and material handling requirements.",
    },
    {
        number: "05",
        icon: Truck,
        title: "Bulk Order Capability",
        description:
            "Evaluate whether the supplier can support your required order quantities and recurring procurement schedule.",
    },
    {
        number: "06",
        icon: Handshake,
        title: "Commercial Terms",
        description:
            "Compare quotations based on product grade, quantity, taxes, delivery arrangements and payment terms.",
    },
];

export default function PVCSelectionFactors() {
    return (
        <section className="relative overflow-hidden bg-[#f8f9fc] py-8 md:py-12">

            {/* Background decoration */}
            <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#d4a445]/10 blur-[100px]" />
            <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#13287a]/10 blur-[100px]" />

            <div className="relative mx-auto max-w-7xl px-5 md:px-8">

                {/* Heading */}
                <div className="mx-auto mb-8 max-w-3xl text-center">

                    <span className="inline-flex items-center gap-2 rounded-full border border-[#d4a445]/40 bg-[#d4a445]/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#a77925]">
                        <span className="h-2 w-2 rounded-full bg-[#d4a445]" />
                        Buying Guide
                    </span>

                    <h2 className="text-3xl font-extrabold text-[#081640] md:text-4xl lg:text-5xl">
                        Factors to Consider When
                        <span className="mt-1 block text-[#c09235]">
                            Selecting a PVC Resin Supplier
                        </span>
                    </h2>

                    {/* <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 md:text-base">
                        Before purchasing PVC Resin for your manufacturing
                        business, evaluate the supplier and product specifications
                        to make an informed procurement decision.
                    </p> */}
                </div>

                {/* Swiper */}
                <div className="relative">
                    <Swiper
                        modules={[ Pagination, Autoplay]}
                        spaceBetween={20}
                        slidesPerView={1}
                        // navigation
                        pagination={{ clickable: true }}
                        autoplay={{
                            delay: 3500,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        loop={true}
                        breakpoints={{
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            1024: {
                                slidesPerView: 3,
                                spaceBetween: 24,
                            },
                        }}
                        className="pvc-factors-swiper !pb-14 !px-1"
                    >
                        {factors.map((factor) => {
                            const Icon = factor.icon;

                            return (
                                <SwiperSlide key={factor.number} className="h-auto">
                                    <div className="group relative flex h-full min-h-[245px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_8px_30px_rgba(8,22,64,0.04)] transition-all duration-300 hover:-translate-y-2 hover:border-[#d4a445]/60 hover:shadow-[0_15px_40px_rgba(8,22,64,0.10)] md:p-7">

                                        {/* Number */}
                                        <span className="absolute right-5 top-5 text-4xl font-black text-[#081640]/[0.05] transition-colors duration-300 group-hover:text-[#d4a445]/20">
                                            {factor.number}
                                        </span>

                                        {/* Icon */}
                                        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#081640] text-[#f7e08a] shadow-lg shadow-[#081640]/15 transition-all duration-300 group-hover:bg-[#d4a445] group-hover:text-[#081640]">
                                            <Icon size={27} strokeWidth={1.8} />
                                        </div>

                                        {/* Content */}
                                        <h3 className="mb-3 pr-8 text-lg font-bold text-[#081640] md:text-xl">
                                            {factor.title}
                                        </h3>

                                        <p className="text-sm leading-7 text-gray-600">
                                            {factor.description}
                                        </p>

                                        {/* Bottom accent */}
                                        <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#b8862b] to-[#f7e08a] transition-all duration-500 group-hover:w-full" />
                                    </div>
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>
                </div>

            </div>

            {/* Swiper styling */}
            <style jsx global>{`
                .pvc-factors-swiper .swiper-button-next,
                .pvc-factors-swiper .swiper-button-prev {
                    width: 42px;
                    height: 42px;
                    border-radius: 50%;
                    background: #081640;
                    color: #f7e08a;
                    transition: all 0.3s ease;
                }

                .pvc-factors-swiper .swiper-button-next:hover,
                .pvc-factors-swiper .swiper-button-prev:hover {
                    background: #d4a445;
                    color: #081640;
                }

                .pvc-factors-swiper .swiper-button-next::after,
                .pvc-factors-swiper .swiper-button-prev::after {
                    font-size: 14px;
                    font-weight: 900;
                }

                .pvc-factors-swiper .swiper-pagination-bullet {
                    width: 8px;
                    height: 8px;
                    background: #081640;
                    opacity: 0.25;
                }

                .pvc-factors-swiper .swiper-pagination-bullet-active {
                    width: 24px;
                    border-radius: 10px;
                    background: #d4a445;
                    opacity: 1;
                }

                @media (max-width: 640px) {
                    .pvc-factors-swiper .swiper-button-next,
                    .pvc-factors-swiper .swiper-button-prev {
                        display: none;
                    }
                }
            `}</style>
        </section>
    );
}
