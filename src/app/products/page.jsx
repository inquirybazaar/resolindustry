import React from 'react'
import Products from './Products'

export const metadata = {
    title: "Industrial Polymers & Chemicals | Resol Industries",
    description: "Browse polymers, PVC raw materials and industrial chemicals supplied by Resol Industries. Explore product categories and request product information.",
    alternates: {
        canonical: "https://www.resolindustries.com/products",
    },
};

export default function page() {
    return (
        <Products />
    )
}
