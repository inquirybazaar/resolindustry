
import React from "react";

export default function Hero({ city }) {
    return (
        <section
            className="relative flex min-h-[500px] items-center justify-center overflow-hidden bg-cover bg-center"
            style={{
                backgroundImage: "url('/product-banner/pvc-banner.webp')",
            }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Content */}
            <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-10 pt-40 text-center">
                <span className="inline-block text-sm font-semibold uppercase tracking-[4px] text-[#f5bd24]">
                    Resol Industries Limited
                </span>

                <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-6xl">
                    PVC Resin Supplier in <span className="text-[#f5bd24]">{city.name}</span>
                </h1>
            </div>
        </section>
    );
}
