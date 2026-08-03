import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isCompact, setIsCompact] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;

      if (current > lastScroll && current > 60) {
        setIsCompact(true); // scroll down → compact
      } else {
        setIsCompact(false); // scroll up → full navbar
      }

      setLastScroll(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  return (
    <nav
      className={`bg-black text-white fixed top-0 left-0 w-full z-50
        border-b border-gray-700 transition-all duration-300 
        ${isCompact ? "h-12" : "h-16"}
      `}
    >
      <div
        className={`max-w-7xl mx-auto px-4 flex items-center justify-between 
          transition-all duration-300 h-full
          ${isCompact ? "py-1" : "py-3"}
        `}
      >
        {/* --------- Logo --------- */}
        <Link
          to="/mainPage"
          className={`font-bold tracking-wide transition-all duration-300 
            ${isCompact ? "text-xl" : "text-2xl"}
          `}
        >
          <span className="text-blue-500">Shop</span>Hub
        </Link>

        {/* --------- Search Bar --------- */}
        <div className="hidden md:flex items-center">
          <input
            type="text"
            placeholder="Search products..."
            className={`px-4 py-2 bg-gray-800 border border-gray-700 hover:border-white
            focus:outline-none rounded-l-full transition-all duration-300
            ${isCompact ? "w-40" : "w-64"}
          `}
          />
          <button className="hover:border-white cursor-pointer px-4 py-2 rounded-r-full bg-blue-500 hover:bg-blue-600 border border-blue-600">
            🔍
          </button>
        </div>

        {/* --------- Icons --------- */}
        <div className="flex items-center gap-6 text-xl">

          {/* Wishlist */}
          <Link to="/wishlist" className="">
            ❤️
          </Link>

          {/* Cart */}
          <Link to="/cart" className="relative hover:text-blue-400">
            🛒
            <span className="absolute -top-2 -right-2 bg-blue-600 text-xs px-1 rounded-full">
              3
            </span>
          </Link>

          {/* Login */}
          <Link
            to="/login"
            className={`border border-blue-600 rounded-full text-sm 
              transition-all duration-300 hover:bg-blue-700 hover:scale-110
              ${isCompact ? "px-3 py-1" : "px-4 py-1.5"}
            `}
          >
            Login
          </Link>
        </div>
      </div>

      {/* --------- Mobile Search --------- */}
      {!isCompact && (
        <div className="md:hidden bg-black px-4 pb-3 transition-all duration-300">
          <input
            type="text"
            placeholder="Search products..."
            className="px-4 py-2 w-full rounded-full bg-gray-800 border border-gray-700"
          />
        </div>
      )}
    </nav>
  );
};

export default Navbar;