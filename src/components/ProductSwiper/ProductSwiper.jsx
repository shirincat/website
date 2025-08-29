import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function ProductSwiper() {
  // 🔹 لیست محصولات
  const products = [
    {
      id: 1,
      title: "لباس زنانه",
      description: "لباسی خاص و متفاوت",
      image: "src/images/ax5.jpg",
      oldPrice: 890000,
      price: 750000,
    },
    {
      id: 2,
      title: "لباس زنانه",
      description: "کیفیت عالی و طراحی مدرن",
      image: "src/images/ax6.jpg",
      oldPrice: 2200000,
      price: 1850000,
    },
    {
      id: 3,
      title: "لباس زنانه",
      description: "جنس بی‌نظیر",
      image: "src/images/ax7.jpg",
      oldPrice: 14500000,
      price: 13200000,
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto p-4">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        breakpoints={{
          640: { slidesPerView: 1.2, spaceBetween: 16 }, // 📱 موبایل
          768: { slidesPerView: 2, spaceBetween: 20 },   // 📲 تبلت
          1024: { slidesPerView: 3, spaceBetween: 24 },  // 💻 دسکتاپ
        }}
        className="pb-12"
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} className="focus:outline-none">
            <div className="border rounded-xl overflow-hidden bg-white shadow hover:shadow-lg transition flex flex-col h-[480px]">
              {/* عکس محصول */}
              <div className="relative w-full h-72">
                <img
                  src={product.image}
                  alt={product.title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* اطلاعات محصول */}
              <div className="p-4 flex flex-col gap-2 flex-grow">
                <h3 className="text-base font-semibold line-clamp-2">
                  {product.title}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-green-600">
                    {product.price.toLocaleString()} تومان
                  </span>
                  {product.oldPrice && (
                    <span className="text-sm line-through text-gray-400">
                      {product.oldPrice.toLocaleString()} تومان
                    </span>
                  )}
                </div>

                <button className="mt-auto rounded-lg border px-3 py-1 text-sm hover:bg-gray-50">
                  افزودن به سبد خرید
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
