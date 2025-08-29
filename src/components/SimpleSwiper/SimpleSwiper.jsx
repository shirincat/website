import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// استایل‌های ضروری Swiper
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function SimpleSwiper() {
  const images = [
    "src/images/ax1.jpg",
    "src/images/ax2.jpg",
    "src/images/ax4.jpg",
  ];

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={16}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        className="rounded-2xl overflow-hidden"
      >
        {images.map((src, i) => (
          <SwiperSlide key={i}>
            <div className="relative w-full h-60 overflow-hidden rounded-xl">
              <img
                src={src}   // ✅ اینجا باید src باشه نه item.image
                alt={`slide-${i}`} // ✅ برای alt هم یه متن ساده
                className="absolute inset-0 w-full h-100 object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
