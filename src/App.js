import React from "react";

import Hero from "./components/Hero";
import FeaturedProducts from "./components/FeaturedProducts";
import PremiumProducts from "./components/PremiumProducts";
import StayUpdated from "./components/StayUpdated";
import AboutUs from "./components/About";
import Footer from "./components/Footer";

function App() {
  return (
    <>
  
    <Hero/>
    <FeaturedProducts/>
    <PremiumProducts/>
      <StayUpdated />
      <AboutUs />
      <Footer />
    </>
  );
}

export default App;
