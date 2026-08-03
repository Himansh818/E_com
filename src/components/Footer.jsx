import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">

        {/* ---- ABOUT ---- */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">About</h3>
          <ul className="space-y-2 text-sm">
            <li className="cursor-pointer hover:text-white">Contact Us</li>
            <li className="cursor-pointer hover:text-white">About Us</li>
            <li className="cursor-pointer hover:text-white">Careers</li>
            <li className="cursor-pointer hover:text-white">Press</li>
          </ul>
        </div>

        {/* ---- HELP ---- */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">Help</h3>
          <ul className="space-y-2 text-sm">
            <li className="cursor-pointer hover:text-white">Payments</li>
            <li className="cursor-pointer hover:text-white">Shipping</li>
            <li className="cursor-pointer hover:text-white">Cancellation</li>
            <li className="cursor-pointer hover:text-white">FAQ</li>
          </ul>
        </div>

        {/* ---- CONSUMER POLICY ---- */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">Policies</h3>
          <ul className="space-y-2 text-sm">
            <li className="cursor-pointer hover:text-white">Return Policy</li>
            <li className="cursor-pointer hover:text-white">Terms of Use</li>
            <li className="cursor-pointer hover:text-white">Security</li>
            <li className="cursor-pointer hover:text-white">Privacy</li>
          </ul>
        </div>

        {/* ---- SOCIAL ---- */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">Social</h3>
          <ul className="space-y-2 text-sm">
            <li className="cursor-pointer hover:text-white">Facebook</li>
            <li className="cursor-pointer hover:text-white">Twitter</li>
            <li className="cursor-pointer hover:text-white">Instagram</li>
            <li className="cursor-pointer hover:text-white">YouTube</li>
          </ul>
        </div>

        {/* ---- NEWSLETTER ---- */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">Subscribe</h3>
          <p className="text-sm mb-3">Get updates on offers & new products</p>
          <div className="flex">
            <input
              type="text"
              placeholder="Email address"
              className="w-full px-3 py-2 rounded-l bg-gray-800 focus:outline-none text-gray-200"
            />
            <button className="px-4 py-2 bg-blue-600 rounded-r hover:bg-blue-700 text-white">
              Go
            </button>
          </div>
        </div>
      </div>

      {/* ---- BOTTOM ---- */}
      <div className="border-t border-gray-700 py-4 text-center text-sm">
        © {new Date().getFullYear()} YourStore — All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;