import React from "react";
import coverImg from "../../assets/images/Books Covers/1.jpg";
import { useCart } from "../CartContext/CartContext";

const Shop = () => {
  const { addToCart } = useCart();

  const product = {
    id: 1,
    name: "Rich Dad Poor Dad #Trending",
    price: 139,
    oldPrice: 499,
    img: coverImg,
  };

  return (
    <div className="max-w-[1440px] m-auto">
      <div className="book-row py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-md:gap-[40px] gap-[100px]">
        <div className="book-col">
          <div className="img overflow-hidden cursor-pointer">
            <img
              src={product.img}
              className="hover:scale-110 duration-[300ms]"
              alt={product.name}
            />
          </div>
          <h2 className="py-3 text-xl cursor-pointer">{product.name}</h2>
          <div className="price py-2">
            <span className="line-through pr-4">Rs. {product.oldPrice}</span>
            <span>Rs. {product.price}</span>
          </div>
          <button
            className="border py-2 px-4 w-full hover:bg-[#fed700] duration-[300ms] active:bg-red-600"
            onClick={() => addToCart(product)}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Shop;
