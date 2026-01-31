import React from "react";

import product from "../images/hero.png";
import hero2 from "../images/hero2.png";
import ballGold from "../images/ball-gold.png";
import ballWhite from "../images/ball-white.png";
import leaf1 from "../images/leaf1.png";
import leftBg from "../images/hero-left-bg.png";

export default function HeroSection() {
  return (
    <section className="relative w-full bg-[#cfd9ea] overflow-hidden">

      
      <nav className="flex justify-between items-center px-10 py-5 absolute top-0 left-0 w-full z-30">
        <h1 className="text-xl font-bold text-[#1f2a44]">Beautify</h1>

        <ul className="flex gap-8 text-lg font-bold text-[#1f2a44] absolute left-1/2 transform -translate-x-1/2">
          <li className="text-white">Home</li>
          <li>Blog</li>
          <li>Contact Us</li>
          <li>Services</li>
        </ul>
      </nav>

    
      <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 items-center">

       
        <div className="relative z-10">

          
         {/* RIGHT BACKGROUND IMAGE */}
<img
  src={leftBg}
  alt="right background"
  className="absolute -top-50 -right-[530px] w-[520px] opacity-90 z-0"
/>


         
          <h1 className="relative text-4xl md:text-5xl font-bold text-[#1f2a44] leading-tight z-10">
            Enhance <br />
            <span className="text-[#1f2a44]">your Natural</span> <br />
            Radiance
          </h1>

          <button className="relative mt-8 px-6 py-3 bg-[#1f2a44] text-white rounded-md text-sm z-10">
            Order Now
          </button>
        </div>

       
        <div className="relative flex justify-center items-center">
          <img
            src={product}
            alt="background product"
            className="w-[420px] md:w-[480px] z-10"
          />
          <img
            src={hero2}
            alt="front product"
            className="absolute -bottom-10 right-16 w-[300px] md:w-[360px] z-20 drop-shadow-2xl"
          />
        </div>
      </div>

     
      <img src={ballGold} alt="gold ball" className="absolute top-24 right-40 w-20" />
      <img src={ballWhite} alt="white ball" className="absolute top-32 left-1/2 w-14" />
      <img src={ballGold} alt="gold ball" className="absolute bottom-24 left-20 w-16" />
      <img src={leaf1} alt="leaf" className="absolute -bottom-9 right-24 w-40" />

    </section>
  );
}
