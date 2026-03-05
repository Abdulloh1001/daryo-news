import React from "react";
import { Navigation, Pagination, Mousewheel, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../index.css";
import { Video } from "lucide-react";

export default function header() {
  return (
    <div className="w-full h-[400px] flex justify-center gap-4 p-6">
      <div className="w-[1000px] h-full">
        <Swiper
          cssMode={true}
          navigation={true}
          pagination={true}
          mousewheel={true}
          keyboard={true}
          loop={true}
          modules={[Navigation, Pagination, Mousewheel, Keyboard]}
          className="mySwiper max-w-[1300px] h-full mx-auto"
        >
          <SwiperSlide>
            <img
              src="https://api.dunyo.info/public/uploads/files/1772438368420_mfmwx6a4ym.webp"
              alt=""
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="https://api.dunyo.info/public/uploads/files/1772437019059_pjiuisfpqpl.webp"
              alt=""
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="https://api.dunyo.info/public/uploads/files/1772435753863_etkhr35sso6.webp"
              alt=""
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="https://api.dunyo.info/public/uploads/files/1772429145186_6x0o7nrrkzb.webp"
              alt=""
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src="https://api.dunyo.info/public/uploads/files/1772435330615_agwck29vemc.webp"
              alt=""
            />
          </SwiperSlide>
        </Swiper>
      </div>
      <div className="w-[400px] h-[250px] border-t-4 border-red-600 shadow-lg shadow-gray-400 overflow-hidden">
        <div className="flex items-center justify-between p-2 bg-white">
          <h1 className="uppercase text-red-600 font-semibold">
            Jonli translatsiya
          </h1>
          <i className="text-red-600">
            <Video />
          </i>
        </div>

        <img
          src="https://api.dunyo.info/public/uploads/files/1772435330615_agwck29vemc.webp"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
