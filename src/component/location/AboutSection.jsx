
import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowUpRight,
    CheckCircle2,
    Factory,
    PackageCheck,
    Truck,
    Award,
} from "lucide-react";

export default function AboutSection({ city }) {
    const highlights = [
        "Suspension Grade PVC Resin",
        "K Values: 57, 67 and 70",
        "Bulk supply for industrial requirements",
        "20+ years of industry experience",
    ];

    return (
        <section className="relative overflow-hidden border border-gray-300 bg-white py-12 md:py-15">
            {/* Background Decorations */}
            <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#d4a445]/10 blur-[100px]" />
            <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#102A43]/5 blur-[100px]" />

            <div className="relative mx-auto max-w-[1400px] px-5 lg:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

                    {/* LEFT CONTENT */}
                    <div className="order-2 lg:order-1">
                        {/* Label */}
                        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#d4a445]/40 bg-[#d4a445]/10 px-4 py-2">
                            <span className="h-2 w-2 rounded-full bg-[#b8862b]" />
                            <span className="text-xs font-bold uppercase tracking-[2.5px] text-[#b8862b]">
                                Resol Industries Limited
                            </span>
                        </div>

                        {/* Heading */}
                        <h2 className="text-3xl font-extrabold text-[#081640] sm:text-4xl xl:text-[40px]">
                            Reliable PVC Resin Supply for{" "}
                            <span className="bg-gradient-to-r from-[#b8862b] via-[#d4a445] to-[#b8862b] bg-clip-text text-transparent">
                                Industrial & Manufacturing Businesses
                            </span>
                        </h2>

                        {/* Description */}
                        <div className="mt-4 space-y-2 text-sm leading-6 text-gray-800 md:text-base">
                            <p>
                                Looking for a dependable{" "}
                                <strong className="font-bold text-[#081640]">
                                    PVC Resin Supplier in {city}
                                </strong>
                                ? Resol Industries Limited offers quality PVC
                                Resin sourcing and distribution solutions for
                                manufacturers, plastic processors, wholesalers
                                and industrial buyers across {city}.
                            </p>

                            <p>
                                We specialize in the import and distribution of
                                Suspension Grade PVC Resin, catering to
                                different industrial applications and
                                manufacturing requirements. Our product range
                                includes PVC Resin in K Values of{" "}
                                <strong className="font-bold text-[#081640]">
                                    57, 67 and 70
                                </strong>
                                , suitable for various rigid and flexible PVC
                                applications, depending on formulation and
                                processing requirements.
                            </p>

                            <p>
                                With over{" "}
                                <strong className="font-bold text-[#081640]">
                                    20 years of industry experience
                                </strong>
                                , Resol Industries Limited focuses on quality
                                sourcing, product specifications and dependable
                                supply solutions for businesses requiring PVC
                                Resin in bulk quantities.
                            </p>

                            <p>
                                Whether you manufacture PVC pipes, electrical
                                cables, footwear, PVC panels, films or sheets,
                                we help you source suitable PVC Resin according
                                to your business requirements.
                            </p>
                        </div>

                        {/* CTA */}
                        <div className="mt-9 flex flex-wrap gap-4">
                            <Link
                                href="/contact-us"
                                className="group inline-flex items-center gap-3 rounded-md bg-[#081640] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#081640]/15 transition-all duration-300 hover:bg-[#b8862b] hover:text-[#081640]"
                            >
                                Discuss Your Requirements
                                <ArrowUpRight
                                    size={18}
                                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>

                            <Link
                                href="/products/pvc-resin"
                                className="flex flex-1 items-center justify-center gap-2 rounded-md border border-[#d4a445] px-6 py-3.5 text-sm font-bold text-[#081640] transition-all duration-300 hover:bg-[#d4a445] hover:text-[#081640]"
                            >
                                Explore PVC Resin
                            </Link>
                        </div>
                    </div>

                    {/* RIGHT IMAG  E */}
                    <div className="order-1 lg:order-2">
                        <div className="relative mx-auto max-w-[600px]">

                            {/* Decorative Frame */}
                            <div className="absolute -right-3 -top-3 h-full w-full rounded-2xl border-2 border-[#d4a445]/50 sm:-right-5 sm:-top-5" />

                            {/* Main Image */}
                            <div className="group relative aspect-[4/4.2] overflow-hidden rounded-2xl bg-[#f5f6f8] shadow-2xl shadow-[#081640]/15">
                                <Image
                                    src="/product-image/pvcresin.webp"
                                    alt="PVC Suspension Grade Resin supplied by Resol Industries Limited"
                                    fill
                                    priority={false}
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                {/* Image Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#081640]/65 via-transparent to-transparent" />

                                {/* Image Bottom Text */}
                                {/* <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                                    <p className="text-xs font-bold uppercase tracking-[3px] text-[#f7e08a]">
                                        Quality Polymer Solutions
                                    </p>
                                    <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                                        Dependable PVC Resin Supply
                                    </h3>
                                    <p className="mt-2 text-sm text-white/80">
                                        Supporting industrial and manufacturing
                                        requirements.
                                    </p>
                                </div> */}
                            </div>

                            {/* Experience Card */}
                            <div className="absolute -bottom-7 left-4 flex items-center gap-4 rounded-xl border border-[#d4a445]/40 bg-white p-4 shadow-xl sm:-left-7 sm:p-5">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#081640] text-[#f5bd24]">
                                    <Award size={26} />
                                </div>

                                <div>
                                    <h4 className="text-2xl font-extrabold leading-none text-[#081640]">
                                        20+
                                    </h4>
                                    <p className="mt-1 text-xs font-semibold text-gray-500">
                                        Years of Experience
                                    </p>
                                </div>
                            </div>

                            {/* Top Right Decoration */}
                            <div className="absolute -right-2 top-8 hidden h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-[#f5bd24] to-[#b8862b] text-[#081640] shadow-lg sm:flex">
                                <PackageCheck size={30} />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
