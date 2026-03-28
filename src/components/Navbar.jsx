import React, { useState, useEffect } from "react";
import { HiMenuAlt1 } from "react-icons/hi";
import { FiSearch } from "react-icons/fi";
import {
  MdHealthAndSafety,
  MdOutlineLaptopMac,
  MdOutlineContentCut,
  MdOutlineCheckroom,
  MdOutlineHomeWork,
  MdOutlineBabyChangingStation,
  MdOutlineMusicNote,
  MdOutlineLocalGroceryStore,
  MdOutlineBusinessCenter,
  MdOutlineSportsSoccer,
  MdOutlineDirectionsCar,
  MdOutlineHouseSiding,
  MdOutlinePets,
  MdOutlinePalette,
  MdChevronRight,
  MdKeyboardArrowDown,
} from "react-icons/md";
import { RiAccountCircleFill } from "react-icons/ri";
import { IoLanguage, IoMoonSharp } from "react-icons/io5";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [dark, setDark] = useState(false);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  const categories = [
    { name: "Health & Supplements", icon: <MdHealthAndSafety /> },
    { name: "Electronics", icon: <MdOutlineLaptopMac /> },
    { name: "Beauty & Personal Care", icon: <MdOutlineContentCut /> },
    { name: "Fashion", icon: <MdOutlineCheckroom /> },
    { name: "Home & Kitchen", icon: <MdOutlineHomeWork /> },
    { name: "Baby Essentials", icon: <MdOutlineBabyChangingStation /> },
    { name: "Musical Instruments", icon: <MdOutlineMusicNote /> },
    { name: "Grocery & Gourmet Food", icon: <MdOutlineLocalGroceryStore /> },
    { name: "Office Supplies", icon: <MdOutlineBusinessCenter /> },
    { name: "Sports Outdoor & Fitness", icon: <MdOutlineSportsSoccer /> },
    { name: "Automotive", icon: <MdOutlineDirectionsCar /> },
    { name: "Household Supplies", icon: <MdOutlineHouseSiding /> },
    { name: "Pet Supplies", icon: <MdOutlinePets /> },
    { name: "Arts Crafts & Sewing", icon: <MdOutlinePalette /> },
  ];

  return (
    <div className="bg-white cursor-pointer dark:bg-gray-800 shadow-md font-sans w-full sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between px-6 py-3 gap-6">
        <div className="shrink-0">
          <img
            width="110"
            src="https://d3ulwu8fab47va.cloudfront.net/skin/frontend/default/ubuycom-v1/images/header/logo-ubuy.svg"
            alt="Logo"
          />
        </div>

        <div className="relative group shrink-0">
          <button className="flex items-center gap-2 text-black dark:text-white px-3 py-2 rounded-md font-bold transition-all hover:bg-gray-100 dark:hover:bg-gray-700">
            <HiMenuAlt1 className="dark:text-white " size={26} />
            <span className="text-sm dark:text-white uppercase tracking-wide">
              Explore
            </span>
            <MdKeyboardArrowDown
              size={20}
              className="text-gray-500 dark:text-gray-400"
            />
          </button>

          <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute left-0 top-full mt-1 w-[650px] bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 shadow-2xl z-50 transition-all duration-300 flex rounded-sm overflow-hidden">
            <div className="w-1/2 border-r border-gray-100 dark:border-gray-600 py-2 max-h-[500px] overflow-y-auto bg-white dark:bg-gray-700">
              {categories.map((cat, index) => (
                <div
                  key={index}
                  onMouseEnter={() => setActiveCategory(index)}
                  className="flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-gray-600 cursor-pointer transition-colors border-l-4 border-transparent hover:border-orange-500 group/item"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl text-gray-400 group-hover/item:text-orange-500">
                      {cat.icon}
                    </span>
                    <span className="text-[13px] font-medium text-gray-700 dark:text-gray-300">
                      {cat.name}
                    </span>
                  </div>
                  <MdChevronRight className="text-gray-300 group-hover/item:text-orange-500" />

                  {activeCategory === index && (
                    <div className="absolute left-[50%] top-0 w-1/2 h-full bg-gray-50 dark:bg-gray-600 p-6 border-l border-gray-100 dark:border-gray-600 animate-in fade-in slide-in-from-left-2">
                      <h4 className="font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-500 pb-3 mb-4 text-sm uppercase tracking-wide">
                        {cat.name}
                      </h4>
                      <ul className="space-y-3 text-[13px] text-gray-600 dark:text-gray-300">
                        <li className="hover:text-orange-600 transition-all">
                          Popular Brands
                        </li>
                        <li className="hover:text-orange-600 transition-all">
                          New Arrivals
                        </li>
                        <li className="hover:text-orange-600 transition-all">
                          Best Sellers
                        </li>
                        <li className="hover:text-orange-600 transition-all">
                          View All Products
                        </li>
                      </ul>
                      <div className="mt-8 p-3 bg-orange-100 dark:bg-orange-900 rounded-md text-[11px] text-orange-800 dark:text-orange-200 font-semibold">
                        🔥 Up to 50% OFF in {cat.name}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="w-1/2 bg-gray-50 dark:bg-gray-600 pointer-events-none flex items-center justify-center text-gray-300 dark:text-gray-400 italic text-sm p-10 text-center">
              Hover over a category to see details
            </div>
          </div>
        </div>

        <div className="flex-1 flex items-center">
          <div className="flex w-full bg-[#F1F3F5] dark:bg-gray-700 rounded-full border border-gray-200 dark:border-gray-600 p-0.5 focus-within:bg-white dark:focus-within:bg-gray-600 focus-within:ring-2 focus-within:ring-yellow-400 transition-all">
            <input
              type="text"
              placeholder="Search for products, brands and more"
              className="w-full bg-transparent px-6 py-2.5 text-sm outline-none text-gray-700 dark:text-white placeholder-gray-400 dark:placeholder-gray-400"
            />

            <div className="flex items-center gap-2 px-4 border-l border-gray-300 dark:border-gray-600 cursor-pointer">
              <img
                src="https://flagcdn.com/w20/us.png"
                alt="US"
                className="w-5 h-3.5 object-cover rounded-sm"
              />
              <span className="text-[13px] font-bold text-gray-700 dark:text-white">
                US
              </span>
              <MdKeyboardArrowDown className="text-gray-500 dark:text-gray-400" />
            </div>

            <button className="bg-[#FFC107] hover:bg-[#E6AF00] w-11 h-11 flex items-center justify-center rounded-full transition-all shrink-0">
              <FiSearch size={20} className="text-white font-bold" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <IoLanguage className="text-xl" />
          <select
            onChange={(e) => i18n.changeLanguage(e.target.value)}
            className=" text-gray-700 dark:text-gray-300 rounded-md p-1"
          >
            <option value="en">English</option>
            <option value="uz">Uzbek</option>
            <option value="ru">Russian</option>
          </select>
        </div>

        <div className="relative group">
          <div className="flex items-center gap-1 cursor-pointer py-2 group">
            <RiAccountCircleFill className="text-2xl dark:text-white" />
            <span className="font-bold text-2xl text-gray-700 dark:text-white group-hover:text-orange-500">
              Account
            </span>
            <MdKeyboardArrowDown
              size={18}
              className="text-gray-400 dark:text-gray-500"
            />
          </div>

          <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute right-0 top-full w-48 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-xl rounded-md py-2 z-50 transition-all">
            <div className="px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm cursor-pointer dark:text-white">
              Sign In
            </div>
            <div className="px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm cursor-pointer border-t dark:border-gray-700 dark:text-white">
              Your Orders
            </div>
            <div className="px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm cursor-pointer dark:text-white">
              Wishlist
            </div>
          </div>
        </div>
        <button
          onClick={() => setDark(!dark)}
          className="ml-4 bg-gray-200 dark:bg-gray-600 p-2 rounded-full transition-all hover:bg-gray-300 dark:hover:bg-gray-500"
        >
          <IoMoonSharp className="text-gray-700 dark:text-gray-300" />
        </button>
      </div>
    </div>
  );
}
