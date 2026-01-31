import React from "react";

import sun from "../images/sun.png";
import antiaging from "../images/antiaging.png";
import night from "../images/night.png";
import hydrating from "../images/hydrating.png";
import brightening from "../images/brightening.png";
import soothing from "../images/soothing.png";
import leaf from "../images/leaf.png";

const data = [
  { img: sun, title: "Sun Creams" },
  { img: antiaging, title: "Anti-Aging Creams" },
  { img: night, title: "Night Creams" },
  { img: hydrating, title: "Hydrating Creams" },
  { img: brightening, title: "Brightening Creams" },
  { img: soothing, title: "Soothing Creams" },
];

function FeaturedProducts() {
  return (
    <section className="relative w-full bg-white py-24 overflow-hidden">

      <img
        src={leaf}
        alt="leaf"
        className="absolute -left-20 top-0 w-[320px] opacity-95"
      />

     
      <div className="relative z-10 max-w-6xl mx-auto px-6">

        <h2 className="text-3xl font-semibold text-center text-[#1f2a44] mb-16">
          Our Featured Products
        </h2>

        <div className="grid md:grid-cols-2 gap-x-24 gap-y-14">
          {data.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-6"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-28 h-28 object-cover rounded-md shrink-0"
              />

              <div>
                <h4 className="font-semibold text-[#1f2a44] mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed max-w-sm">
                  It is a long established fact that a reader will be distracted
                  by the readable content of a page when.
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedProducts;
