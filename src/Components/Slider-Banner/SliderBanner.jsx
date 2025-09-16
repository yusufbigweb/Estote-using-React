import React, { useState, useEffect } from "react";
import bgSlider from '../../assets/images/bg-banner.webp'

const slides = [
  {
    id: 1,
    image: 'https://99bookstores.com/cdn/shop/files/WhatsApp_Image_2025-03-12_at_10.14.29_PM.jpg?v=1741797911&width=1500',
    title: "Summer Sale",
    subtitle: "LIVE NOW AND GET IT!",
  },
  {
    id: 2,
    image: "https://99bookstores.com/cdn/shop/files/Blue_Simple_Special_Offer_Big_Sale_Banner_Landscape_8__11zon.png?v=1731425505&width=1500",
    title: "Special Offer Winter Sale Live Now",
    subtitle: "Up To 90% Off",
  },
  {
    id: 3,
    image: "https://99bookstores.com/cdn/shop/files/WhatsAppImage2024-01-13at11.10.42PM.jpg?v=1705168121",
    title: "COMBO SET JoJo's Bizarre Adventure 1-2-3",
    subtitle: "The Complete First Three Parts of JoJo’s Bizarre Adventure",
  },
];

const SliderBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide every 5s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === slides.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[500px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              {slide.title}
            </h2>
            <p className="text-lg md:text-xl text-gray-200 mt-2">
              {slide.subtitle}
            </p>
          </div>
        </div>
      ))}

      {/* dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full ${
              index === currentIndex ? "bg-[#fed700]" : "bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default SliderBanner;
