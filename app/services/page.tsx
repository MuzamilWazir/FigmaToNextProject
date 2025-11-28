import React from 'react'
import BreakSection from "@/components/BreackSection/BreakSection";
import FeaturesCard from "@/components/DetailsSection/FeaturesCard";
import Footer from "@/components/Footer/Footer";
import Fram from "@/components/Fram/Fram";
import FreqAckQus from "@/components/FrequentlyAskQuestion/FreqAckQus";
import GridStructure from "@/components/gridStructure/GridStructure";
import Hero from "@/components/heroSection/Hero";
import Navbar from "@/components/Nav/Navbar";
import PricingSection from "@/components/PricingSection/PricingSection";
import QoutationSection from "@/components/qoute/QoutationSection";

const page = () => {
  return (
        <div className='bg-black sm:bg-black overflow-hidden'>  <Hero />
      <BreakSection />
   <FeaturesCard/>
      <QoutationSection/>
      <PricingSection/>
      <FreqAckQus/>
      <Fram/>
      <Footer/></div>
  )
}

export default page