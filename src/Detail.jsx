import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { IoMdArrowRoundBack } from "react-icons/io";

export default function Detail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  const getProduct = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`https://dummyjson.com/products/${id}`);
      setProduct(res.data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400 text-sm">Yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div>

      <div className="container px-5 pt-6 mx-auto">
        <Link
          to={"/"}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-indigo-500 transition"
        >
          <IoMdArrowRoundBack className="text-xl" />
          <span className="text-sm font-medium">Orqaga</span>
        </Link>
      </div>

      <section className="text-gray-600 body-font overflow-hidden">
        <div className="container px-5 py-10 mx-auto">
          <div className="lg:w-4/5 mx-auto flex flex-wrap">

            <img
              alt={product.title}
              className="lg:w-1/2 w-full lg:h-auto h-64 object-contain object-center rounded-2xl bg-gray-50 p-6"
              src={product.thumbnail}
            />

            <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0">

              <h2 className="text-sm title-font text-gray-500 tracking-widest uppercase">
                {product.brand}
              </h2>

              <h1 className="text-gray-900 text-3xl title-font font-medium mb-1">
                {product.title}
              </h1>

              <div className="flex mb-4 items-center gap-2">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      fill={star <= Math.round(product.rating) ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      className="w-4 h-4 text-indigo-500"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-500 text-sm">
                  {product.rating} — {product.reviews?.length} ta sharh
                </span>
              </div>

              <p className="leading-relaxed mb-4">{product.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-indigo-50 text-indigo-600 text-xs font-medium px-3 py-1 rounded-full capitalize">
                  {product.category}
                </span>
                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full ${
                    product.availabilityStatus === "In Stock"
                      ? "bg-green-50 text-green-600"
                      : "bg-red-50 text-red-500"
                  }`}
                >
                  {product.availabilityStatus}
                </span>
              </div>

              <div className="border-t border-gray-100 pt-4 mb-4 space-y-1">
                <p className="text-sm text-gray-400">🚚 {product.shippingInformation}</p>
                <p className="text-sm text-gray-400">🛡️ {product.warrantyInformation}</p>
                <p className="text-sm text-gray-400">📦 Minimum buyurtma: {product.minimumOrderQuantity} ta</p>
              </div>

              <div className="flex items-center gap-4 mt-4">
                <div>
                  <span className="title-font font-bold text-3xl text-gray-900">
                    ${product.price}
                  </span>
                  <span className="ml-2 text-sm text-green-500 font-medium">
                    -{product.discountPercentage?.toFixed(0)}% chegirma
                  </span>
                </div>
                <button className="flex ml-auto text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded-xl transition">
                  Savatga qo'shish
                </button>
                <button className="rounded-full w-10 h-10 bg-gray-100 p-0 border-0 inline-flex items-center justify-center text-gray-500 hover:text-red-500 transition">
                  <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-5 h-5" viewBox="0 0 24 24">
                    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {product.reviews?.length > 0 && (
            <div className="lg:w-4/5 mx-auto mt-12">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Mijozlar sharhlari</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {product.reviews.map((review, index) => (
                  <div key={index} className="bg-gray-50 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">
                        {review.reviewerName[0]}
                      </div>
                      <span className="text-sm font-medium text-gray-700">{review.reviewerName}</span>
                    </div>
                    <div className="flex mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg
                          key={star}
                          fill={star <= review.rating ? "currentColor" : "none"}
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          className="w-3 h-3 text-yellow-400"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-sm text-gray-500">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
      
