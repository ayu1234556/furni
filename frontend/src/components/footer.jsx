import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] text-white px-6 md:px-16 pt-16 pb-10">

      {/* GRID */}
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* Company */}
        <div>
          <h3 className="text-2xl md:text-3xl font-extrabold mb-4">
            Furniture Haven
          </h3>
          <p className="text-gray-300 text-sm md:text-base leading-7">
            Discover elegant and modern furniture crafted with quality materials.
            We bring comfort, luxury, and durability to your home.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h5 className="text-xl md:text-2xl font-bold mb-4">
            Quick Links
          </h5>
          <ul className="space-y-2 text-sm md:text-base">
            <li><a href="/" className="hover:text-cyan-400 transition">Home</a></li>
            <li><a href="/" className="hover:text-cyan-400 transition">About Us</a></li>
            <li><a href="/" className="hover:text-cyan-400 transition">Shop</a></li>
            <li><a href="/" className="hover:text-cyan-400 transition">Contact</a></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h5 className="text-xl md:text-2xl font-bold mb-4">
            Categories
          </h5>
          <ul className="space-y-2 text-sm md:text-base">
            <li><a href="/" className="hover:text-cyan-400 transition">Sofa</a></li>
            <li><a href="/" className="hover:text-cyan-400 transition">Bed</a></li>
            <li><a href="/" className="hover:text-cyan-400 transition">Almirah</a></li>
            <li><a href="/" className="hover:text-cyan-400 transition">Dining Table</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h5 className="text-xl md:text-2xl font-bold mb-4">
            Contact Us
          </h5>

          <p className="text-sm md:text-base">📍 Delhi</p>
          <p className="text-sm md:text-base">📞 8839693702</p>
          <p className="text-sm md:text-base">📧 jayushi892@gmail.com</p>

          {/* Newsletter */}
          <div className="mt-5">
            <h6 className="text-lg font-semibold mb-2">
              Subscribe Newsletter
            </h6>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-2 rounded bg-white/20 placeholder-gray-300 text-white focus:outline-none mb-2"
            />

            <button className="w-full bg-cyan-500 hover:bg-cyan-600 py-2 rounded font-semibold transition hover:scale-105">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      {/* Divider */}
      <hr className="border-white/30 my-6" />

      {/* Bottom */}
      <div className="text-center text-gray-300 text-sm md:text-base">
        © 2026 Jayushi Furniture | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;