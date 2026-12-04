
"use client";

import React, { useState } from "react";
import { Plus, Minus, MessageCircle, ArrowUpRight } from "lucide-react";


export default function PVCResinFAQ({ city }) {
    const faqs = [
        {
            question: `Who is a reliable PVC Resin supplier in ${city}?`,
            answer:
                `Resol Industries Limited offers PVC Resin sourcing and distribution solutions for manufacturers, wholesalers and industrial buyers in ${city} and across India.`,
        },
        {
            question: "What types of PVC Resin are available?",
            answer:
                "Suspension Grade PVC Resin is available in different K Values, including K57, K67 and K70. The suitable grade depends on the intended application and processing requirements.",
        },
        {
            question: "What is the standard packaging of PVC Resin?",
            answer:
                "PVC Resin is commonly supplied in industrial packaging, including 25 KG bags. Resol Industries Limited offers PVC Resin in 25 KG packaging, subject to product availability.",
        },
        {
            question: `What is the price of PVC Resin in ${city}?`,
            answer:
                "PVC Resin prices depend on the grade, K Value, order quantity, international market conditions, import costs and applicable commercial terms. Contact Resol Industries Limited for current pricing.",
        },
        {
            question: "Can I purchase PVC Resin in bulk?",
            answer:
                "Yes. Resol Industries Limited caters to bulk industrial procurement and distribution enquiries. Buyers can share their required grade, quantity and delivery location to request a quotation.",
        },
        {
            question: "What is Suspension Grade PVC Resin used for?",
            answer:
                "Suspension Grade PVC Resin is used in manufacturing pipes, fittings, profiles, footwear, cable compounds, films, sheets and other PVC-based products.",
        },
        {
            question: "Which PVC Resin grade is suitable for pipe manufacturing?",
            answer:
                "K67 is commonly considered for rigid PVC pipe manufacturing, although the final selection depends on pipe specifications, formulation and processing requirements.",
        },
        {
            question: `Does Resol Industries Limited supply PVC Resin across ${city}?`,
            answer:
                `Resol Industries Limited supports industrial buyers across India through its distribution network, including ${city}. Contact the team to confirm delivery arrangements for your location.`,
        },
        {
            question: "What factors should I consider before choosing a PVC Resin supplier?",
            answer:
                "Consider product specifications, K Value availability, technical documentation, packaging, bulk supply capability, pricing and delivery arrangements.",
        },
        {
            question: "How can I request a PVC Resin quotation?",
            answer:
                "Contact Resol Industries Limited through its website enquiry form or official contact channels. Share your required K Value, quantity, application and delivery location to request a quotation.",
        },
    ];
    const [activeIndex, setActiveIndex] = useState(0);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="relative bg-white py-12 md:py-15">

            {/* Background decoration */}
            <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#d4a445]/10 blur-[110px]" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#13287a]/10 blur-[110px]" />

            <div className="relative mx-auto max-w-7xl px-5 md:px-8">

                <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">

                    {/* Left content */}
                    <div className="lg:sticky lg:top-10 lg:self-start">

                        <span className="inline-flex items-center gap-2 rounded-full border border-[#d4a445]/40 bg-[#d4a445]/10 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#a77925]">
                            <span className="h-2 w-2 rounded-full bg-[#d4a445]" />
                            FAQ / Help Center
                        </span>

                        <h2 className="text-3xl font-extrabold text-[#081640] md:text-4xl lg:text-5xl">
                            Frequently Asked
                            <span className="mt-1 block text-[#c09235]">
                                Questions
                            </span>
                            <span className="mt-1 block text-[#081640]">
                                About PVC Resin
                            </span>
                        </h2>

                        <p className="mt-6 max-w-md text-sm leading-6 text-gray-600 md:text-base">
                            Find answers to common questions about PVC Resin
                            grades, applications, packaging, bulk procurement
                            and pricing from Resol Industries Limited.
                        </p>

                        {/* Contact card */}
                        <div className="mt-9 overflow-hidden rounded-2xl bg-[#081640] p-6 text-white shadow-xl shadow-[#081640]/10 md:p-7">

                            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#d4a445] text-[#081640]">
                                <MessageCircle size={24} />
                            </div>

                            <h3 className="text-xl font-bold">
                                Still have questions?
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-white/70">
                                Our team can help you with PVC Resin grades,
                                bulk requirements and product enquiries.
                            </p>

                            <a
                                href="https://wa.me/919355804591"
                                className="mt-6 inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-[#d4a445] to-[#f7e08a] px-5 py-3 text-sm font-bold text-[#081640] transition-all hover:shadow-lg hover:shadow-[#d4a445]/20"
                            >
                                Contact Our Team
                                <ArrowUpRight size={18} />
                            </a>
                        </div>

                    </div>

                    {/* Right FAQ accordion */}
                    <div className="space-y-3">

                        {faqs.map((faq, index) => {
                            const isOpen = activeIndex === index;

                            return (
                                <div
                                    key={index}
                                    className={`overflow-hidden rounded-xl border transition-all duration-300 ${isOpen
                                        ? "border-[#d4a445]/60 bg-[#fffdf8] shadow-md shadow-[#081640]/5"
                                        : "border-gray-200 bg-white hover:border-[#d4a445]/50"
                                        }`}
                                >

                                    <button
                                        type="button"
                                        onClick={() => toggleFAQ(index)}
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center gap-4 p-5 text-left md:p-6"
                                    >

                                        <span
                                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-sm font-extrabold transition-all duration-300 ${isOpen
                                                ? "bg-[#081640] text-[#f7e08a]"
                                                : "bg-[#f1f3f8] text-[#13287a]"
                                                }`}
                                        >
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <span className="flex-1 text-sm font-bold leading-6 text-[#081640] md:text-base">
                                            {faq.question}
                                        </span>

                                        <span
                                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen
                                                ? "rotate-180 bg-[#d4a445] text-[#081640]"
                                                : "bg-[#f1f3f8] text-[#081640]"
                                                }`}
                                        >
                                            {isOpen ? (
                                                <Minus size={18} />
                                            ) : (
                                                <Plus size={18} />
                                            )}
                                        </span>

                                    </button>

                                    <div
                                        className={`grid transition-all duration-300 ease-in-out ${isOpen
                                            ? "grid-rows-[1fr] opacity-100"
                                            : "grid-rows-[0fr] opacity-0"
                                            }`}
                                    >
                                        <div className="overflow-hidden">
                                            <div className="border-t border-[#d4a445]/20 px-5 pb-5 pt-4 pl-[76px] md:px-6 md:pb-6 md:pl-[88px]">
                                                <p className="text-sm leading-7 text-gray-600">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            );
                        })}

                    </div>

                </div>
            </div>
        </section>
    );
}
