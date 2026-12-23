import React from 'react'
import ContactPage from './Contact'

export const metadata = {
    title: "Contact Resol Industries | Product & Supply Enquiries",
    description: "Contact Resol Industries for polymer, PVC resin, Calcium Carbonate and chemical product enquiries. Reach our team for specifications and supply information.",
    alternates: {
        canonical: "https://www.resolindustries.com/contact-us",
    },
};

export default function page() {
    return (
        <ContactPage />
    )
}