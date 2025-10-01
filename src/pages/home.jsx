import React from "react";

import Navbar from "@/components/nav";
import Hero from "@/components/hero";
import HowItWorks from "@/components/works";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <HowItWorks />
    </>
  );
}