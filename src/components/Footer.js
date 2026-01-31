import React from "react";
import about1 from "../images/about1.png";
import news1 from "../images/news1.png";
import news2 from "../images/news2.png";

import {
  FaFacebookF,
  FaPinterestP,
  FaWhatsapp,
  FaInstagram,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative bg-[#bcc6de] text-[#1f2a44] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 py-16">

        
        <div className="flex flex-col md:flex-row justify-between mb-10">
          <h2 className="text-xl font-semibold mb-6 md:mb-0">Beautify</h2>

          <div>
            <p className="font-semibold mb-3 text-right md:text-left">
              Follow us
            </p>
            <div className="flex gap-4 text-lg">
              <FaFacebookF />
              <FaPinterestP />
              <FaWhatsapp />
              <FaInstagram />
            </div>
          </div>
        </div>

        
        <div className="grid gap-10 md:grid-cols-3 items-start">

         
          <div>
            <h3 className="font-semibold mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li>Home</li>
              <li>Blog</li>
              <li>Contact us</li>
              <li>Services</li>
            </ul>
          </div>

        
          <div>
            <h3 className="font-semibold mb-4">About Us</h3>
            <ul className="space-y-2 text-sm">
              <li>(456) 789-12301</li>
              <li>info@modrino.co.uk</li>
              <li>South 13th street</li>
              <li>New York, America</li>
            </ul>
          </div>

        
          <div>
            <h3 className="font-semibold mb-4">Recent News</h3>

            <div className="flex items-center gap-3 mb-4">
              <img
                src={news1}
                alt="news"
                className="w-12 h-12 rounded-md object-cover"
              />
              <div className="text-sm">
                <p className="text-xs text-gray-600">June 14, 2024</p>
                <p className="font-medium">Anti-Aging Cream</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <img
                src={news2}
                alt="news"
                className="w-12 h-12 rounded-md object-cover"
              />
              <div className="text-sm">
                <p className="text-xs text-gray-600">June 14, 2024</p>
                <p className="font-medium">Night Cream</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="text-center text-xs text-gray-700 pb-6">
        © 2024 Bake House. All rights reserved
      </div>

      
      <img
        src={about1}
        alt="leaf"
        className="absolute bottom-0 right-0 w-40 md:w-56 pointer-events-none"
      />
    </footer>
  );
}

export default Footer;
