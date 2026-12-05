
"use client";

import React from "react";
import Link from "next/link";
import {
    ArrowUpRight,
    Boxes,
    Factory,
    PackageCheck,
    Layers3,
    Handshake,
    RefreshCcw,
    CheckCircle2,
    Truck,
    Phone,
    MessageCircle,
} from "lucide-react";

import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaWhatsapp,
} from "react-icons/fa";

const benefits = [
    {
        icon: RefreshCcw,
        number: "01",
        title: "Regular PVC Resin Procurement",
        description:
            "Supply enquiries for businesses requiring PVC Resin for their ongoing manufacturing and production schedules.",
    },
    {
        icon: Boxes,
        number: "02",
        title: "Bulk Industrial Orders",
        description:
            "Bulk procurement solutions for manufacturers and industrial buyers with varying material requirements.",
    },
    {
        icon: Layers3,
        number: "03",
        title: "Multiple K Value Requirements",
        description:
            "Enquire about different suspension grade PVC Resin K Values, including K57, K67 and K70.",
    },
    {
        icon: Factory,
        number: "04",
        title: "Manufacturing Raw Materials",
        description:
            "PVC Resin supply enquiries for industrial manufacturing and plastic processing applications.",
    },
    {
        icon: Handshake,
        number: "05",
        title: "Commercial Supply Arrangements",
        description:
            "Discuss procurement requirements, quantities and applicable commercial terms with our team.",
    },
    {
        icon: RefreshCcw,
        number: "06",
        title: "Recurring Purchase Requirements",
        description:
            "Connect with our team to discuss recurring purchasing needs and ongoing industrial supply arrangements.",
    },
];

export default function PVCWholesaleSection({ city }) {
    return (
        <section className="relative overflow-hidden border border-gray-300 bg-white py-8 md:py-10">

            {/* Background Decorations */}
            <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#13287a]/[0.035] blur-3xl" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#d4a445]/[0.07] blur-3xl" />

            <div className="relative mx-auto max-w-[1450px] px-3 sm:px-8 lg:px-16">
                {/* Main Layout */}
                <div className="border-y border-gray-200 bg-[#081640] py-5 md:py-10">
                    <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-16">

                        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

                            {/* LEFT CONTENT */}
                            <div className="max-w-4xl">

                                <div className="mb-4 flex items-center gap-3">
                                    <span className="h-[2px] w-10 bg-[#d4a445]" />
                                    <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#fff]">
                                        Industrial Bulk Supply
                                    </span>
                                </div>

                                <h2 className="text-3xl font-black leading-tight text-[#fff] sm:text-4xl lg:text-[42px]">
                                    PVC Resin Wholesale Supplier
                                    <span className="text-[#b8862b]">
                                        {" "}for Bulk Requirements
                                    </span>
                                </h2>

                                <p className="mt-5 max-w-3xl text-sm leading-7 text-gray-200 sm:text-[15px]">
                                    Industrial manufacturers and plastic processing companies often
                                    require PVC Resin in bulk quantities to support regular production
                                    schedules.
                                </p>

                                <p className="mt-2 max-w-3xl text-sm leading-7 text-gray-200 sm:text-[15px]">
                                    Choosing a dependable PVC Resin wholesale supplier can help
                                    businesses streamline raw material procurement and maintain
                                    better control over their purchasing requirements.
                                </p>

                            </div>

                            {/* RIGHT CONTACT */}
                            <div className="flex shrink-0 flex-col gap-5 lg:min-w-[250px] lg:items-end">

                                {/* Social Icons */}
                                <div className="flex items-center gap-3">
                                    <span className="mr-1 text-[10px] font-extrabold uppercase tracking-widest text-gray-200">
                                        Follow Us
                                    </span>

                                    <a
                                        href="https://www.linkedin.com/company/resol-industries-ltd"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="LinkedIn"
                                        className="flex h-10 w-10 items-center justify-center border border-gray-200 text-[#fff] transition hover:border-[#d4a445] hover:bg-[#081640] hover:text-white"
                                    >
                                        <FaLinkedinIn size={16} />
                                    </a>

                                    <a
                                        href="https://www.instagram.com/resol_industries_ltd/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Instagram"
                                        className="flex h-10 w-10 items-center justify-center border border-gray-200 text-[#fff] transition hover:border-[#d4a445] hover:bg-[#081640] hover:text-white"
                                    >
                                        <FaInstagram size={16} />
                                    </a>

                                    <a
                                        href="https://www.facebook.com/ResolIndustriesLtd"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Facebook"
                                        className="flex h-10 w-10 items-center justify-center border border-gray-200 text-[#fff] transition hover:border-[#d4a445] hover:bg-[#081640] hover:text-white"
                                    >
                                        <FaFacebookF size={15} />
                                    </a>
                                </div>

                                {/* Call & WhatsApp */}
                                <div className="flex flex-wrap gap-3">

                                    <a
                                        href="tel:+919355804591"
                                        className="group flex items-center border border-white justify-center gap-2 bg-[#fff] px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider hover:text-white transition hover:bg-[#081640]"
                                    >
                                        <Phone size={16} />
                                        Call Now
                                    </a>

                                    <a
                                        href="https://wa.me/919355804591"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex items-center justify-center gap-2 border border-green-600 hover:border-[#d4a445] bg-green-500 px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#fff] transition hover:bg-[#d4a445]"
                                    >
                                        <FaWhatsapp size={17} />
                                        WhatsApp
                                        <ArrowUpRight size={15} />
                                    </a>

                                </div>

                            </div>
                        </div>

                        {/* Bottom Gold Line */}
                        <div className="mt-8 h-[2px] w-full bg-gradient-to-r from-transparent via-[#d4a445]/60 to-transparent" />

                    </div>
                </div>

                {/* PROCUREMENT REQUIREMENTS */}
                <div className="mt-10">

                    <div className="mb-10 text-center">
                        <div className="mb-2 flex items-center justify-center gap-3">
                            <span className="h-[2px] w-9 bg-[#d4a445]" />
                            <span className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#13287a]">
                                Our Supply Solutions
                            </span>
                            <span className="h-[2px] w-9 bg-[#d4a445]" />
                        </div>

                        <h3 className="text-3xl font-black text-[#081640] sm:text-4xl">
                            Bulk PVC Resin Procurement
                            <span className="block text-[#b8862b]">
                                Requirements We Cater To
                            </span>
                        </h3>

                        {/* <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-500">
                            Our team welcomes procurement enquiries for different
                            quantities, grades and industrial purchasing requirements.
                        </p> */}
                    </div>

                    {/* Cards */}
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {benefits.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.number}
                                    className="group relative overflow-hidden border border-gray-200 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#d4a445] hover:shadow-[0_18px_45px_-20px_rgba(8,22,64,0.22)]"
                                >
                                    {/* Number */}
                                    <span className="absolute right-5 top-4 text-5xl font-black text-[#081640]/[0.045] transition-colors group-hover:text-[#d4a445]/20">
                                        {item.number}
                                    </span>

                                    {/* Icon */}
                                    <div className="flex h-14 w-14 items-center justify-center bg-[#081640] text-[#f7e08a] transition-all duration-300 group-hover:bg-[#d4a445] group-hover:text-[#081640]">
                                        <Icon size={25} strokeWidth={1.7} />
                                    </div>

                                    <h4 className="mt-4 text-lg font-extrabold leading-snug text-[#081640]">
                                        {item.title}
                                    </h4>

                                    <p className="mt-3 text-sm leading-6 text-gray-500">
                                        {item.description}
                                    </p>

                                    <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-2 text-[10px] font-bold uppercase tracking-widest text-[#b8862b]">
                                        <CheckCircle2 size={15} />
                                        Bulk Supply Enquiries
                                    </div>

                                    <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#b8862b] via-[#f7e08a] to-[#d4a445] transition-all duration-500 group-hover:w-full" />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
