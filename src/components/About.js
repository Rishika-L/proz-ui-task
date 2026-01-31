import React from "react";

import product from "../images/about.png";
import model from "../images/about2.png";
import leaf from "../images/about1.png";
import ballGold from "../images/ball-gold.png";
import ballWhite from "../images/ball-white.png";

function About() {
  return (
    <section className="relative w-full bg-[#c8d2e8] overflow-hidden py-28">
      <div className="max-w-7xl mx-auto px-6 relative">

        <div className="grid md:grid-cols-3 items-center">

          {/* LEFT PRODUCT – BIGGER THAN CONTAINER & SHIFTED LEFT */}
          <div className="relative flex justify-start">
            <img
              src={product}
              alt="product"
              className="
                w-[420px] md:w-[540px]
                -ml-24 md:-ml-36
                z-20
              "
            />
          </div>

          {/* CENTER TEXT */}
          <div className="text-center z-30 px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1f2a44] mb-4">
              About Us
            </h2>

            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
              It is a long established fact that a reader will be distracted
              by the readable content of a page when looking at its layout.
              The point of using.
            </p>

            <button className="px-6 py-2.5 bg-[#1f2a44] text-white rounded-md text-sm md:text-base">
              Read More
            </button>
          </div>

          {/* RIGHT MODEL – SMALL & CLEAN */}
          <div className="relative flex justify-end">
            <img
              src={model}
              alt="model"
              className="w-[250px] md:w-[290px] z-20"
            />
          </div>
        </div>
      </div>

      {/* RIGHT LEAF – MOVED MORE TOP */}
      <img
        src={leaf}
        alt="leaf"
        className="
          absolute
          -top-10 md:-top-5
          right-8 md:right-1
          w-36 md:w-44
          z-10
        "
      />

      {/* BALLS */}
      <img
        src={ballGold}
        alt="ball"
        className="absolute top-48 left-[40%] w-14"
      />

      <img
        src={ballWhite}
        alt="ball"
        className="absolute bottom-28 left-[46%] w-20"
      />

      <img
        src={ballGold}
        alt="ball"
        className="absolute bottom-36 right-[36%] w-16"
      />
    </section>
  );
}

export default About;
