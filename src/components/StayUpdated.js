import React from "react";
import updated from "../images/updated.png";


function StayUpdated() {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-gray-600 mb-6">
            Subscribe to our newsletter for latest news and blogs.
          </p>
          <div className="flex max-w-md">
            <input
              type="email"
              placeholder="Enter Your E-mail"
              className="flex-1 px-4 py-3 border rounded-l-md outline-none"
            />
            <button className="bg-indigo-900 text-white px-6 rounded-r-md">
              Subscribe
            </button>
          </div>
        </div>

        <img
                         src={updated}


          alt="Stay Updated"
          className="w-full max-w-sm mx-auto"
        />

      </div>
    </section>
  );
}

export default StayUpdated;
