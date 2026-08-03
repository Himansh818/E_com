import React, { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  // Fetch products
  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
    };

    fetchData();
  }, []);

  return (
    <div className="w-full flex flex-col gap-10 p-4">

      {/* ---------------------- FEATURED PRODUCT SLIDER ---------------------- */}
      <section>
        <h2 className="text-xl font-semibold mb-3">Featured Deals</h2>

        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          {products.slice(0, 10).map((item) => (
            <div
              key={item.id}
              onClick={()=> {
                navigate(`/products/${item.id}`)
                console.log(item)
              }}
              className="min-w-45 bg-white p-4 rounded-xl shadow cursor-pointer 
              transition-transform duration-300 ease-out hover:scale-105 hover:shadow-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-32 object-contain w-full"
              />
              <p className="mt-2 text-sm font-medium line-clamp-1">
                {item.title}
              </p>
              <p className="text-green-600 font-semibold">₹{item.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------- POPULAR PRODUCTS GRID ---------------------- */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xl font-semibold">Popular Products</h2>
          <button className="text-blue-600 flex items-center gap-1 hover:underline">
            View All <ChevronRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {products.slice(0, 8).map((item) => (
            <div
              key={item.id}
              onClick={()=> navigate(`/products/${item.id}`) }
              className="bg-white p-3 rounded-xl shadow cursor-pointer 
              transition-transform duration-300 ease-out hover:scale-105 hover:shadow-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-40 w-full object-contain"
              />
              <p className="mt-2 text-sm font-medium line-clamp-1">
                {item.title}
              </p>
              <p className="text-green-600 font-semibold">₹{item.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------- TRENDING DEALS ---------------------- */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-xl font-semibold">Trending Deals </h2>
          <button className="text-blue-600 flex items-center gap-1 hover:underline">
            View All <ChevronRight size={18} />
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          {products.slice(10, 16).map((item) => (
            <div
              key={item.id}
              onClick={()=> navigate(`/products/${item.id}`) }
              className="min-w-50 bg-white p-4 rounded-xl shadow cursor-pointer 
              transition-transform duration-300 ease-out hover:scale-105 hover:shadow-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-32 object-contain w-full"
              />
              <p className="font-medium mt-2 line-clamp-1">{item.title}</p>
              <p className="text-green-600 font-semibold">₹{item.price}</p>
              <p className="text-xs text-gray-500">Limited Time Offer</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default HeroSection;