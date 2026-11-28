
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { Phone, MessageCircle, GraduationCap } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const Hero = () => {
  const slides = [
    {
      image: "/images/slide-1.jpeg",
      title: "Welcome to R.P.S Public School",
      subtitle: "A Place Where Learning Meets Excellence",
    },
    {
      image: "/images/slide-2.jpeg",
      title: "Building Bright Futures",
      subtitle: "Quality Education for Every Child",
    },
    {
      image: "/images/slide-3.jpeg",
      title: "Learn Today, Lead Tomorrow",
      subtitle: "Knowledge, Discipline and Success",
    },
  ];

  return (
    <section id="home" className="w-full">

      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full aspect-[16/9] min-h-[320px] max-h-[650px] bg-red-900">

              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>

              {/* Hero Content */}
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-7xl mx-auto w-full px-8 sm:px-12">

                  <div className="max-w-2xl text-white">

                    <p className="inline-flex items-center gap-2 bg-yellow-400 text-red-900 px-4 py-2 rounded-full text-xs sm:text-sm font-bold mb-4">
                      <GraduationCap size={18} />
                      NURSERY TO CLASS 8TH
                    </p>

                    <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                      {slide.title}
                    </h2>

                    <p className="mt-4 text-base sm:text-xl text-gray-100">
                      {slide.subtitle}
                    </p>

                    <div className="mt-6">
                      <p className="text-yellow-300 font-bold text-sm sm:text-lg">
                        ENGLISH MEDIUM | CBSE BOARD
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3 mt-7">

                      <a
                        href="tel:+916386487893"
                        className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-red-900 px-5 py-3 rounded-full font-bold transition"
                      >
                        <Phone size={18} />
                        Call Now
                      </a>

                      <a
                        href="https://wa.me/916386487893?text=Hello%2C%20I%20want%20to%20know%20about%20R.P.S%20Public%20School."
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 border-2 border-white hover:bg-white hover:text-red-900 px-5 py-3 rounded-full font-bold transition"
                      >
                        <MessageCircle size={18} />
                        WhatsApp
                      </a>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;
