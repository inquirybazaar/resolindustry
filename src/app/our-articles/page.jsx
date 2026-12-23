import React from 'react'
import Articles from './Articles'

export const metadata = {
    title: "Our Articles | Resol Industries",
    description: "Explore Our Articles from Resol Industries. Contact our team for product information and supply enquiries.",
    alternates: {
        canonical: "https://www.resolindustries.com/our-articles",
    },
};

export default function page() {
    return (
        <Articles />
    )
}
