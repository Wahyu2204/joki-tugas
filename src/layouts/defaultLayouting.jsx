import React from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";

const DefaultLayouting = ({ children }) => {
  return (
    <div className="container">
      <Header />
      <div className="container">{children}</div>
      <Footer />
    </div>
  );
};

export default DefaultLayouting;
