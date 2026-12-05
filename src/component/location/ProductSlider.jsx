
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import {
    ArrowUpRight,
    MessageCircle,
    ChevronLeft,
    ChevronRight,
    Sparkles,
} from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import { FaWhatsapp } from "react-icons/fa";

const products = [
    {
        name: "PVC Resin",
        slug: "ppvc-resin",
        image: "/product-image/pvcresin.webp",
    },
    {
        name: "EVA",
        slug: "eva-resin",
        image: "/product-image/EVA_1.webp",
    },
    {
        name: "Polyethylene (PE)",
        slug: "polyethylene",
        image: "/product-image/Polyethylene.webp",
    },
    {
        name: "Polypropylene (PP)",
        slug: "polypropylene",
        image: "/product-image/Polypropylene.webp",
    },
    {
        name: "Polystyrene (PS)",
        slug: "polystyrene",
        image: "/product-image/PSS_.webp",
    },
    {
        name: "Polyolefin Elastomer (POE)",
        slug: "poe",
        image: "/product-image/POE.webp",
    },
    {
        name: "PET Resin",
        slug: "pet-resin",
        image: "/product-banner/pts_jumbo_bann_corr_.webp",
    },
    {
        name: "Calcium Carbonate Powder",
        slug: "precipitated-calcium",
        image: "/product-image/Calcium-Carbonate.webp",
    },
];

export default function ProductSlider() {
    const whatsappNumber = "919355804591";

    const whatsappLink = (product) =>
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            `Hello Resol Industries Limited, I am interested in ${product.name}. Please share product details and pricing.`
        )}`;

    return (
        <section className="relative overflow-hidden bg-white py-8 md:py-12">

            {/* Background Decorations */}
            <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#d4a445]/[0.06] blur-[100px]" />
            <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-[#13287a]/[0.04] blur-[100px]" />

            <div className="relative z-10 mx-auto max-w-[1400px] px-5">

                {/* Section Heading */}
                <div className="mb-5 text-center sm:mb-8">

                    <div className="mb-1 inline-flex items-center gap-2 rounded-full border border-[#d4a445]/40 bg-[#f7e08a]/10 px-4 py-2">
                        <Sparkles size={14} className="text-[#b8862b]" />

                        <span className="text-xs font-bold uppercase tracking-[3px] text-[#b8862b]">
                            Our Products
                        </span>

                        <Sparkles size={14} className="text-[#b8862b]" />
                    </div>

                    <h2 className="text-3xl font-extrabold text-[#081640] md:text-4xl">
                        Explore Our{" "}
                        <span className="bg-gradient-to-r from-[#b8862b] via-[#d4a445] to-[#b8862b] bg-clip-text text-transparent">
                            Product Range
                        </span>
                    </h2>

                    {/* <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-500 md:text-base">
                        Premium quality polymer resins and industrial raw
                        materials for diverse manufacturing requirements.
                    </p> */}

                    <div className="mx-auto mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-[#d4a445] to-transparent" />
                </div>

                {/* Product Slider */}
                <div className="product-slider relative px-1">

                    <Swiper
                        modules={[Navigation, Autoplay]}
                        navigation={{
                            prevEl: ".product-prev",
                            nextEl: ".product-next",
                        }}
                        autoplay={{
                            delay: 3000,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}
                        loop={true}
                        spaceBetween={14}
                        slidesPerView={2}
                        breakpoints={{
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
                            1280: {
                                slidesPerView: 5,
                                spaceBetween: 20,
                            },
                        }}
                    >
                        {products.map((product) => (
                            <SwiperSlide key={product.slug} className="h-auto">
                                <div className="group h-full overflow-hidden rounded-xl border border-[#d4a445]/30 bg-white shadow-[0_5px_20px_rgba(8,22,64,0.06)] transition-all duration-500 hover:-translate-y-1 hover:border-[#d4a445] hover:shadow-[0_15px_35px_rgba(8,22,64,0.12)]">

                                    {/* Product Image */}
                                    <Link
                                        href={`/products/${product.slug}`}
                                        className="relative flex h-[160px] items-center justify-center overflow-hidden bg-white p-3 sm:h-[210px]"
                                    >
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />

                                        {/* Image Hover Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#081640]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                                        {/* View Icon */}
                                        <span className="absolute right-3 top-3 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full border border-[#d4a445]/50 bg-[#081640] text-[#f7e08a] opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                            <ArrowUpRight size={17} />
                                        </span>
                                    </Link>

                                    {/* Product Details */}
                                    <div className="border-t border-[#d4a445]/20 px-2 py-3 sm:px-2 sm:py-3">

                                        <h3 className="mb-2 flex items-center justify-center text-center text-xs font-extrabold uppercase tracking-wide text-[#081640] transition-colors duration-300 group-hover:text-[#b8862b] sm:text-sm">
                                            {product.name}
                                        </h3>

                                        <div className="flex gap-2">

                                            {/* View Button */}
                                            <Link
                                                href={`/products/${product.slug}`}
                                                className="flex flex-1 items-center justify-center gap-1 rounded-md border border-[#081640] px-1 py-2 text-[10px] font-bold uppercase tracking-wide text-[#081640] transition-all duration-300 hover:bg-[#081640] hover:text-white sm:gap-1.5 sm:text-xs"
                                            >
                                                <ArrowUpRight size={14} />
                                                View
                                            </Link>

                                            {/* Inquiry Button */}
                                            <a
                                                href={whatsappLink(product)}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex flex-1 items-center justify-center gap-1 rounded-md border border-green-500 bg-gradient-to-r from-green-400 via-green-500 to-green-600 px-1 py-2 text-[10px] font-extrabold uppercase tracking-wide text-[#fff] transition-all duration-300 hover:brightness-110 sm:gap-1.5 sm:text-xs"
                                            >
                                                <FaWhatsapp size={14} />
                                                Inquiry
                                            </a>

                                        </div>
                                    </div>

                                    {/* Bottom Gold Line */}
                                    <div className="h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#b8862b] via-[#f7e08a] to-[#d4a445] transition-transform duration-500 group-hover:scale-x-100" />

                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Previous Button */}
                    <button
                        type="button"
                        className="product-prev absolute -left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4a445]/60 bg-[#081640] text-[#f7e08a] shadow-lg transition-all duration-300 hover:border-[#d4a445] hover:bg-[#d4a445] hover:text-[#081640] sm:-left-5 sm:h-11 sm:w-11"
                        aria-label="Previous products"
                    >
                        <ChevronLeft size={23} />
                    </button>

                    {/* Next Button */}
                    <button
                        type="button"
                        className="product-next absolute -right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#d4a445]/60 bg-[#081640] text-[#f7e08a] shadow-lg transition-all duration-300 hover:border-[#d4a445] hover:bg-[#d4a445] hover:text-[#081640] sm:-right-5 sm:h-11 sm:w-11"
                        aria-label="Next products"
                    >
                        <ChevronRight size={23} />
                    </button>

                </div>

                {/* Bottom Label */}
                <div className="mt-5 flex items-center justify-center gap-3">
                    <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#d4a445]" />

                    <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#b8862b] sm:text-xs">
                        Quality • Reliability • Excellence
                    </p>

                    <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#d4a445]" />
                </div>

            </div>
        </section>
    );
}
