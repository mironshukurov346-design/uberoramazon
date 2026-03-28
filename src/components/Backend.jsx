import axios from "axios";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const ITEMS_PER_PAGE = 8;

export default function Backend() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);
  const getData = async () => {
    setLoading(true);
    try {
      const res = await axios.get("https://dummyjson.com/products?limit=100");
      setData(res.data.products);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentData = data.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getPageNumbers = () => {
    const pages = [];
    const delta = 2;
    const left = currentPage - delta;
    const right = currentPage + delta;

    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= left && i <= right)) {
        pages.push(i);
      }
    }

    const withDots = [];
    let prev = null;
    for (const page of pages) {
      if (prev && page - prev > 1) {
        withDots.push("...");
      }
      withDots.push(page);
      prev = page;
    }
    return withDots;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400 text-sm">Yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen dark:bg-gray-800  bg-gray-100 py-10 px-6">
      <h1 className="text-3xl pt-6 font-bold cursor-pointer text-gray-800 mb-8 text-center">
        Tavsiya etilgan mahsulotlar
      </h1>
      <p className="text-center max-w-[700px] text-gray-600 ml-[380px] cursor-pointer pb-9">
        Siz uchun tanlab olingan yangi mahsulotlar. Trenddagi gadjetlar, moda va
        hayot tarziga oid buyumlarni ko‘ring.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2  cursor-pointer md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {currentData.length ? (
          currentData.map((item) => (
            <Link to={"/about/1"} className="flex flex-col  rounded p-2">
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
              >
             
                <div className="relative bg-gray-50 h-56 flex items-center justify-center p-4">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                  <span className="absolute top-3 right-3 bg-white text-gray-700 text-xs font-semibold tracking-widest px-3 py-1 rounded-full shadow-sm uppercase">
                    {item.brand}
                  </span>
                </div>

                <div className="p-4 flex  cursor-pointer flex-col flex-1">
                  <h2 className="text-base font-bold text-gray-900 mb-1 line-clamp-1">
                    {item.title}
                  </h2>
                  <p className="text-sm text-gray-400 line-clamp-2 mb-4 flex-1">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-xl font-bold text-green-500">
                      ${item.price}
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400 text-sm">⭐</span>
                      <span className="text-sm font-medium text-gray-500">
                        {item.rating}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <p className="text-gray-400 cursor-pointer col-span-4 text-center text-lg">
            MALUMOT YOQ
          </p>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-10">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-xl text-sm font-medium bg-white shadow-sm border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            ← Oldingi
          </button>

          {getPageNumbers().map((page, index) =>
            page === "..." ? (
              <span key={`dots-${index}`} className="px-2 text-gray-400">
                ...
              </span>
            ) : (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`w-10 h-10 rounded-xl text-sm font-semibold transition ${
                  currentPage === page
                    ? "bg-green-500 text-white shadow-md"
                    : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 shadow-sm"
                }`}
              >
                {page}
              </button>
            ),
          )}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-xl text-sm font-medium bg-white shadow-sm border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            Keyingi →
          </button>
        </div>
      )}

      <p className="text-center text-gray-400 text-xs mt-4">
        {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, data.length)} /{" "}
        {data.length} ta mahsulot
      </p>
    </div>
  );
}
