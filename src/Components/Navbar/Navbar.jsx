import React, { useState } from "react";
import logo from "../../assets/images/logo.png";
import bag_icon from "../../assets/images/bag-icon.svg";
import search_icon from "../../assets/images/search-icon.svg";
import menu_icon from "../../assets/images/list.svg";
import x_icon from "../../assets/images/x-lg.svg";
import SearchBar from "../SearchBar/SearchBar";
import { Link } from "react-router-dom";
import Cart from "../Cart/Cart";
import { useCart } from "../CartContext/CartContext"; // 👈 import

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const { cartItems } = useCart(); // 👈 read from context

  return (
    <>
      <nav className="shadow-md ps-4 pe-4 max-md:bg-white max-md:relative max-md:z-50 ">
        <div className="max-w-[1440px] m-auto flex justify-between items-center">
          {/* Mobile Menu Icon */}
          <div className="md:hidden block">
            {!menuOpen ? (
              <img
                onClick={() => setMenuOpen(true)}
                className="w-[25px] cursor-pointer"
                src={menu_icon}
                alt="Open menu"
              />
            ) : (
              <img
                onClick={() => setMenuOpen(false)}
                className="w-[25px] cursor-pointer"
                src={x_icon}
                alt="Close menu"
              />
            )}
          </div>

          {/* Logo */}
          <div className="logo left-side">
            <Link to={"/"}>
              <img className="w-[70px] p-1" src={logo} alt="Logo" />
            </Link>
          </div>

          {/* Menu Items */}
          <div
            className={`max-md:fixed max-md:top-[71px] max-md:left-0 max-md:h-screen max-md:w-3/4 max-md:bg-[#fed700] max-md:px-5 
            max-md:z-[50] transform transition-transform duration-300 ease-in-out
            ${
              menuOpen
                ? "max-md:translate-x-0"
                : "max-md:-translate-x-full"
            } md:static md:transform-none`}
          >
            <ul className="md:flex gap-6">
              <Link to={"/"}>
                <li className="py-3">Home</li>
              </Link>
              <li className="py-3">Product Category</li>
              <li className="py-3">About us</li>
              <li className="py-3">Return & Replacement</li>
              <li className="py-3">Contact us</li>
              <li className="py-3">Terms & Conditions</li>
              <li className="py-3">Privacy Policy</li>
            </ul>
          </div>

          {/* Right Side Icons */}
          <div className="right-side flex gap-6">
            <img
              className="w-[25px] hover:scale-110 cursor-pointer"
              src={search_icon}
              alt="Search"
              onClick={() => setSearchOpen(true)}
            />

            {/* bag icon with badge */}
            <div className="relative">
              <img
                className="w-[22px] hover:scale-110 cursor-pointer"
                src={bag_icon}
                alt="Bag"
                onClick={() => setCartOpen(true)}
              />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
                  {cartItems.length}
                </span>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Dark overlay for menu */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`max-md:fixed max-md:inset-0 max-md:z-[40] 
          bg-[rgba(0,0,0,0.5)] transition-opacity duration-300 
          ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
      />

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex justify-center items-start pt-20">
          <div className="bg-white p-4 rounded shadow-lg w-full max-w-md relative">
            <button
              className="absolute top-2 right-2 text-gray-500 font-bold text-xl"
              onClick={() => setSearchOpen(false)}
            >
              &times;
            </button>
            <SearchBar onSearch={(query) => console.log("Search:", query)} />
          </div>
        </div>
      )}

      {/* Cart Modal */}
      {cartOpen && (
        <Cart items={cartItems} onClose={() => setCartOpen(false)} />
      )}
    </>
  );
};

export default Navbar;
