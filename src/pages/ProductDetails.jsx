import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const ProductDetails = () => {

  const navigate = useNavigate();

  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await res.json();
      setProduct(data);

      // fetch related products based on category
      const relatedRes = await fetch(`https://fakestoreapi.com/products`);
      const all = await relatedRes.json();
      const filtered = all.filter(
        (item) => item.category === data.category && item.id !== data.id
      );
      setRelated(filtered);
    };

    fetchProduct();
  }, [id]);

  if (!product) return <p className="p-4">Loading...</p>;

  return (
    <>
    <Navbar />
    <div className="mt-15 p-4 max-w-5xl mx-auto">
      {/* ---------------- PRODUCT MAIN SECTION ---------------- */}
      <div className="grid md:grid-cols-2 gap-10">
        {/* IMAGE SIDE */}
        <div className="flex justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="h-80 object-contain"
          />
        </div>

        {/* DETAILS SIDE */}
        <div>
          <h1 className="text-2xl font-semibold">{product.title}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-2">
            <Star size={18} className="text-yellow-500" />
            <span className="font-medium">{product.rating.rate}</span>
            <span className="text-gray-500">
              ({product.rating.count} reviews)
            </span>
          </div>

          {/* Price */}
          <p className="text-3xl font-bold text-green-600 mt-4">
            ₹{product.price}
          </p>

          {/* Category */}
          <p className="mt-2 text-sm text-gray-600 capitalize">
            Category:{" "}
            <span className="font-medium text-black">
              {product.category}
            </span>
          </p>

          {/* Description */}
          <p className="mt-4 text-gray-700">{product.description}</p>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button className="bg-yellow-500 hover:bg-yellow-600 px-6 py-3 rounded-lg font-semibold shadow">
              Add to Cart
            </button>
            <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold text-white shadow">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* ---------------- RELATED PRODUCTS SECTION ---------------- */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-4">
          Related Products
        </h2>

        <div className="flex gap-4 overflow-x-auto pb-3 no-scrollbar">
          {related.map((item) => (
            <div
              key={item.id}
              className="min-w-48 bg-white p-4 rounded-xl shadow cursor-pointer transition-transform duration-300 hover:scale-105"
              onClick={() => {
                navigate(`/products/${item.id}`)
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-32 w-full object-contain"
              />
              <p className="font-medium mt-2 line-clamp-1">
                {item.title}
              </p>
              <p className="text-green-600 font-semibold">
                ₹{item.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
      <Footer />
    </>
  );

};

export default ProductDetails;