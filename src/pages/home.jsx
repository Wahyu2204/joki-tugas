import React from "react";

import Header from "@/components/header";
import Hero from "@/components/hero";
import TugasPopuler from "@/components/tugasPopuler";
import HowItWorks from "@/components/works";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <TugasPopuler />
      <HowItWorks />
      <Footer />
    </>
  );
}
