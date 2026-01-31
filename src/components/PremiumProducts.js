import React from "react";

import product from "../images/products.png";
import aloe from "../images/aloe.png";
import organic from "../images/organic.png";
import jojoba from "../images/jojoba.png";

function PremiumProducts() {
  return (
    <section className="w-full bg-[#cfd9ea] py-24">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">

        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center">
          <h2 className="text-[40px] font-semibold text-[#1f2a44] leading-[1.2] mb-5">
            Premium <br />
            <span className="font-bold">Quality Products</span>
          </h2>

          <p className="text-[14px] text-gray-700 max-w-md mb-8 leading-relaxed">
            It is a long established fact that a reader will be distracted by
            the readable content of a page like readable English.
          </p>

          <h4 className="text-[14px] font-semibold text-[#1f2a44] mb-6">
            What’s in it?
          </h4>

          {/* ICON ROW */}
          <div className="flex gap-12 items-start">
            <div className="flex flex-col items-center text-center">
              <img
                src={aloe}
                alt="Aloe Vera"
                className="h-10 mb-2 object-contain"
              />
              <p className="text-xs text-gray-700">Aloe Vera</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <img
                src={organic}
                alt="Organic"
                className="h-10 mb-2 object-contain"
              />
              <p className="text-xs text-gray-700">Organic</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <img
                src={jojoba}
                alt="Jojoba Extract"
                className="h-10 mb-2 object-contain"
              />
              <p className="text-xs text-gray-700">Jojoba Extract</p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center md:justify-end">
          <img
            src={product}
            alt="Premium Products"
            className="w-[680px] max-w-none object-contain"
          />
        </div>

      </div>
    </section>
  );
}

export default PremiumProducts;
