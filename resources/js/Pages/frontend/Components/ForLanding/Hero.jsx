import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import { Link } from "@inertiajs/react";

const CustomNextButton = ({ onClick }) => {
  return (
    <div
      className="absolute top-1/2 right-4 z-10 transform -translate-y-1/2 p-2 bg-black bg-opacity-30 rounded cursor-pointer"
      onClick={onClick}
    >
      <FaChevronRight color="white" size={20} />
    </div>
  );
};

const CustomPrevButton = ({ onClick }) => {
  return (
    <div
      className="absolute top-1/2 left-4 z-10 transform -translate-y-1/2 p-2 bg-black bg-opacity-30 rounded cursor-pointer"
      onClick={onClick}
    >
      <FaChevronLeft color="white" size={20} />
    </div>
  );
};

const Hero = ({ sliders }) => {
  const nextButtonRef = useRef(null);
  const prevButtonRef = useRef(null);

  return (
    <div className="relative">
      <Swiper
        modules={[Pagination, Navigation, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
        speed={500}
        navigation={{
          nextEl: nextButtonRef.current,
          prevEl: prevButtonRef.current,
        }}
        onSwiper={(swiper) => {
          // Update navigation elements once Swiper is initialized
          if (nextButtonRef.current && prevButtonRef.current) {
            swiper.params.navigation.nextEl = nextButtonRef.current;
            swiper.params.navigation.prevEl = prevButtonRef.current;
            swiper.navigation.init();
            swiper.navigation.update();
          }
        }}
      >
        {/* First Slide */}
        {sliders.map((slider) => {
          return (
            <>
              <SwiperSlide>
                <div className={`bg-center bg-cover text-${slider.text_align}`}
                  style={{
                    backgroundImage: slider?.image
                      ? `url(/images/${slider?.image})`
                      : `url(placeholder/373x233.png)`,
                  }}
                >
                  <div className="container flex justify-between items-center md:py-44 py-24 pr-5 md:pr-0">
                    {slider.text_align === "right" && (
                      <div className="md:flex-1"></div>
                    )}
                    <div className="md:flex-1 text-white">
                      <h1 className="font-bold text-4xl md:text-5xl">
                        {slider.title}
                      </h1>
                      <h2 className="py-3 font-semibold text-sm md:text-lg">
                        {slider.subtitle}
                      </h2>
                      <p className="pb-8 text-sm md:text-base">
                        {slider.description}
                      </p>
                      <Link href="/shop">
                        <button className="border-[3px] rounded p-2 px-8">
                          Shop Now
                        </button>
                      </Link>
                    </div>
                    {slider.text_align === "left" && (
                      <div className="md:flex-1"></div>
                    )}
                  </div>
                </div>
              </SwiperSlide>
            </>
          )
        })}
      </Swiper>

      {/* Custom Navigation Buttons */}
      {sliders.length > 1 && (
        <>
          <div ref={nextButtonRef}>
            <CustomNextButton />
          </div>
          <div ref={prevButtonRef}>
            <CustomPrevButton />
          </div>
        </>
      )}
    </div>
  );
};

export default Hero;

