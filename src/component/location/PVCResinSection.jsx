
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import {
    ArrowUpRight,
    CheckCircle2,
    Package,
    Factory,
    Layers3,
    ChevronLeft,
    ChevronRight,
    Phone,
} from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const grades = [
    {
        grade: "K57",
        subtitle: "Lower K Value Grade",
        image: "/product-image/pvcresin.webp",
        description:
            "A lower K Value suspension PVC resin grade used in selected processing applications based on formulation.",
        applications: ["Selected PVC Products", "Specialized Processing", "PVC Compounds"],
    },
    {
        grade: "K67",
        subtitle: "Rigid PVC Applications",
        image: "/product-image/pvcresin.webp",
        description:
            "A commonly used suspension grade for rigid PVC manufacturing, including pipes, fittings and profiles.",
        applications: ["PVC Pipes", "Pipe Fittings", "PVC Profiles"],
        featured: true,
    },
    {
        grade: "K70",
        subtitle: "Higher K Value Grade",
        image: "/product-image/pvcresin.webp",
        description:
            "A higher K Value grade used in selected applications requiring higher molecular weight characteristics.",
        applications: ["PVC Compounds", "Specialized Products", "Custom Applications"],
    },
];

const specifications = [
    ["Product Name", "PVC Resin"],
    ["Grade", "Suspension Grade"],
    ["Available K Values", "K57, K67, K70"],
    ["Physical Form", "Powder"],
    ["Packaging", "25 KG Bags"],
    [
        "Main Applications",
        "Pipes, Fittings, Footwear, Cable Compounds, Panels, Films & Sheets",
    ],
];

export default function PVCResinSection({ city }) {
    return (
        <section className="relative overflow-hidden bg-white py-12 md:py-15">

            {/* Decorative background */}
            <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#13287a]/[0.035] blur-3xl" />
            <div className="pointer-events-none absolute -left-40 bottom-20 h-96 w-96 rounded-full bg-[#d4a445]/[0.07] blur-3xl" />

            <div className="relative mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-16">

                {/* Section Heading */}
                <div className="mb-8 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">

                    <div>
                        <div className="flex items-center gap-3">
                            <span className="h-[2px] w-12 bg-[#d4a445]" />
                            <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-[#13287a]">
                                Resol Industries Limited
                            </span>
                        </div>

                        <h2 className="max-w-3xl text-3xl font-black leading-tight text-[#081640] sm:text-4xl lg:text-[52px]">
                            Suspension Grade
                            <span className="block text-[#b8862b]">
                                PVC Resin Supplier
                            </span>
                            <span className="mt-2 block text-xl font-bold text-[#13287a] sm:text-2xl">
                                in {city}, India
                            </span>
                        </h2>
                    </div>

                    <div className="border-l-[3px] border-[#d4a445] pl-6">
                        <p className="text-[15px] leading-8 text-gray-600">
                            Resol Industries Limited offers Suspension Grade PVC Resin
                            for various industrial manufacturing applications. Our product
                            range includes different K Values to support diverse processing
                            and manufacturing requirements.
                        </p>
                    </div>
                </div>

                {/* Intro Stats */}
                <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">

                    {[
                        { icon: Package, title: "25 KG", sub: "Bag Packaging" },
                        { icon: Factory, title: "Industrial", sub: "Applications" },
                        { icon: Layers3, title: "3 Grades", sub: "K57, K67 & K70" },
                        { icon: CheckCircle2, title: "Quality", sub: "Focused Supply" },
                    ].map((item, i) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={i}
                                className="group flex items-center gap-3 border border-gray-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#d4a445] hover:shadow-lg sm:p-5"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#081640] text-[#f7e08a] transition-colors group-hover:bg-[#13287a]">
                                    <Icon size={22} />
                                </div>

                                <div>
                                    <h3 className="text-sm font-black uppercase text-[#081640] sm:text-base">
                                        {item.title}
                                    </h3>
                                    <p className="mt-1 text-[11px] text-gray-500 sm:text-xs">
                                        {item.sub}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Product Slider Heading */}
                <div className="mb-7 flex flex-wrap items-end justify-between gap-5">

                    <div>
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#b8862b]">
                            Explore Our Range
                        </span>

                        <h3 className="text-2xl font-black text-[#081640] sm:text-3xl">
                            Available PVC Resin Grades
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Select the appropriate grade for your manufacturing requirements.
                        </p>
                    </div>

                    <div className="flex gap-2">
                        <button className="pvc-prev flex h-11 w-11 items-center justify-center border border-[#081640]/20 text-[#081640] transition hover:border-[#081640] hover:bg-[#081640] hover:text-white">
                            <ChevronLeft size={20} />
                        </button>

                        <button className="pvc-next flex h-11 w-11 items-center justify-center border border-[#081640]/20 text-[#081640] transition hover:border-[#081640] hover:bg-[#081640] hover:text-white">
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>

                {/* Swiper */}
                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={24}
                    slidesPerView={1}
                    loop
                    speed={700}
                    autoplay={{
                        delay: 3500,
                        disableOnInteraction: false,
                    }}
                    navigation={{
                        prevEl: ".pvc-prev",
                        nextEl: ".pvc-next",
                    }}
                    pagination={{
                        clickable: true,
                        el: ".pvc-pagination",
                    }}
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className="!pb-14"
                >
                    {grades.map((item) => (
                        <SwiperSlide key={item.grade} className="h-auto">

                            <div className="group h-full overflow-hidden border border-gray-200 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-[#d4a445] hover:shadow-[0_20px_55px_-20px_rgba(8,22,64,0.22)]">

                                {/* Image */}
                                <div className="relative aspect-square overflow-hidden bg-[#f4f5f8]">

                                    <Image
                                        src={item.image}
                                        alt={`Suspension Grade PVC Resin ${item.grade}`}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <div className="absolute left-4 top-4 bg-[#081640] px-4 py-2 text-xs font-black tracking-widest text-[#f7e08a]">
                                        PVC RESIN
                                    </div>

                                    <div className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#b8862b] via-[#f7e08a] to-[#d4a445] transition-transform duration-500 group-hover:scale-x-100" />
                                </div>

                                {/* Content */}
                                <div className="px-4 py-2">

                                    <div className="mb-3 flex items-center justify-between gap-2">
                                        <h4 className="text-3xl font-black text-[#081640]">
                                            {item.grade}
                                        </h4>

                                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#b8862b]">
                                            {item.subtitle}
                                        </span>
                                    </div>

                                    <p className="text-sm leading-6 text-gray-600">
                                        {item.description}
                                    </p>

                                    {/* <div className="my-5 h-px bg-gray-200" />

                                    <p className="mb-3 text-[11px] font-extrabold uppercase tracking-widest text-[#13287a]">
                                        Typical Applications
                                    </p> */}

                                    {/* <div className="flex flex-wrap gap-2">
                                        {item.applications.map((app) => (
                                            <span
                                                key={app}
                                                className="border border-[#081640]/10 bg-[#f7f8fb] px-3 py-2 text-[11px] font-semibold text-gray-600"
                                            >
                                                {app}
                                            </span>
                                        ))}
                                    </div> */}

                                    <Link
                                        href="/contact-us"
                                        className="mt-4 flex items-center justify-between border-t border-gray-200 pt-2 text-xs font-extrabold uppercase tracking-widest text-[#081640] transition-colors hover:text-[#b8862b]"
                                    >
                                        Enquire About {item.grade}
                                        <ArrowUpRight size={18} />
                                    </Link>
                                </div>
                            </div>

                        </SwiperSlide>
                    ))}
                </Swiper>

                <div className="pvc-pagination mb-16 flex justify-center gap-2" />

                {/* Specifications */}
                <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">

                    <div className="flex flex-col justify-center bg-[#081640] p-8 text-white sm:p-10">

                        <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#f7e08a]">
                            Technical Overview
                        </span>

                        <h3 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">
                            PVC Resin
                            <span className="block text-[#f7e08a]">
                                Product Specifications
                            </span>
                        </h3>

                        <p className="mt-5 text-sm leading-8 text-white/70">
                            Our suspension grade PVC Resin range is available in different
                            K Values to accommodate varying manufacturing and processing
                            requirements.
                        </p>

                        <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-6">
                            <div className="flex h-11 w-11 items-center justify-center bg-[#d4a445] text-[#081640]">
                                <Factory size={21} />
                            </div>
                            <div>
                                <p className="text-sm font-bold">Industrial Supply</p>
                                <p className="text-xs text-white/50">Resol Industries Limited</p>
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="border border-gray-200 bg-white p-5 sm:p-8">

                        <div className="mb-6 flex items-center justify-between">
                            <h4 className="text-xl font-black text-[#081640]">
                                Product Details
                            </h4>

                            <span className="bg-[#081640] px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-[#f7e08a]">
                                PVC Resin
                            </span>
                        </div>

                        <div className="overflow-hidden border border-gray-200">
                            {specifications.map(([label, value], index) => (
                                <div
                                    key={label}
                                    className={`grid grid-cols-[0.85fr_1.15fr] ${index !== specifications.length - 1
                                        ? "border-b border-gray-200"
                                        : ""
                                        }`}
                                >
                                    <div className="bg-[#f5f6f9] px-3 py-4 text-xs font-bold text-[#081640] sm:px-5 sm:text-sm">
                                        {label}
                                    </div>

                                    <div className="px-3 py-4 text-xs leading-6 text-gray-600 sm:px-5 sm:text-sm">
                                        {value}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <p className="mt-5 text-xs leading-6 text-gray-500">
                            The appropriate PVC Resin grade should be selected according
                            to the intended application and technical specifications.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
