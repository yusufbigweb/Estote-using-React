import React from "react";
import Product from "../Shop/Shop"; // import the component from same folder or adjust path

// 👇 Example products array – replace with your own products / API
const productsData = [
  {
    id: 1,
    name: "Rich Dad Poor Dad",
    price: 299,
    image: "/images/book1.jpg",
  },
  {
    id: 2,
    name: "Atomic Habits",
    price: 399,
    image: "/images/book2.jpg",
  },
  {
    id: 3,
    name: "Deep Work",
    price: 350,
    image: "/images/book3.jpg",
  },
  {
    id: 4,
    name: "Think & Grow Rich",
    price: 250,
    image: "/images/book4.jpg",
  },
  // add more as needed
];

const Products = () => {
  return (
    <div className="max-w-[1440px] mx-auto px-6 py-10">
      <h2 className="text-2xl font-semibold mb-6">Our Products</h2>

      {/* Grid of product cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {productsData.map((product) => (
          <Product key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Products;
