import React from "react";
import Landing from "../components/Landing";
import Features from "../components/Features";
import TemplateShowcase from "../components/TemplateShowcase";
import HowItWorksTimeline from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";
import TechStack from "../components/TechStack";
import Faq from "../components/Faq";
import CTASection from "../components/CTASection";
import TrustSection from "../components/TrustSection";
import TrustedLogos from "../components/TrustedLogos";

const Home = () => {
  return (
    <>
        <Landing />

        <Features/>

        <TrustedLogos/>

        <TemplateShowcase/>

        <HowItWorksTimeline/>

        <TrustSection/>

        <Testimonials/>

        <TechStack/>

        <Faq/>

        <CTASection/>
    </>
  );
};

export default Home;
