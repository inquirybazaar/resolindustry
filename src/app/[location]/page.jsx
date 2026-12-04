import React from "react";
import { notFound } from "next/navigation";
import { locations } from "../../../data";
import Hero from "@/component/location/Hero";
import ProductSlider from "@/component/location/ProductSlider";
import AboutSection from "@/component/location/AboutSection";
import WhyChooseUs from "@/component/location/WhyChooseUs";
import IndustriesSlider from "@/component/location/IndustriesSlider";
import PVCResinSection from "@/component/location/PVCResinSection";
import PVCWholesaleSection from "@/component/location/PVCWholesaleSection";
import PVCSelectionFactors from "@/component/location/PVCSelectionFactors";
import PVCResinFAQ from "@/component/location/PVCResinFAQ";

const COMPANY_NAME = "Resol Industries Limited";

export async function generateStaticParams() {
  return locations.map((location) => ({
    location: location.href,
  }));
}

export async function generateMetadata({ params }) {
  const { location } = await params;

  const city = locations.find((item) => item.href === location);

  if (!city) return {};

  return {
    title: `PVC Resin Supplier in ${city.name} | ${COMPANY_NAME}`,
    description: `Looking for a PVC Resin Supplier in ${city.name}? ${COMPANY_NAME} offers Suspension Grade PVC Resin K57, K67 and K70 for industrial and bulk requirements.`,
    alternates: {
      canonical: `https://www.resolindustries.com/${city.href}`,
    },
  };
}

export default async function LocationPage({ params }) {
  const { location } = await params;
  const city = locations.find((item) => item.href === location);

  if (!city) notFound();

  return (
    <>
      <Hero city={city} />
      <ProductSlider />
      <AboutSection city={city.name} />
      <WhyChooseUs city={city.name} />
      <IndustriesSlider city={city.name} />
      <PVCResinSection city={city.name} />
      <PVCWholesaleSection city={city.name} />
      <PVCSelectionFactors city={city.name} />
      <PVCResinFAQ city={city.name} />
    </>
  );
}
