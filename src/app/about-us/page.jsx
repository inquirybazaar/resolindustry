import React from 'react'
import About from './About'

export const metadata = {
    title: "About Resol Industries | Company & Distribution Profile",
    description: "Learn about Resol Industries, its experience in importing and distributing polymers, chemicals and industrial raw materials across India.",
    alternates: {
        canonical: "https://www.resolindustries.com/about-us",
    },
};

export default function page() {
    return (
        <About />
    )
}