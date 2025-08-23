"use client";

import { useTranslation } from "react-i18next";
import "./Home3.css";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useRouter } from "next/navigation";
import "swiper/css";
import "swiper/css/navigation";

export default function Home3Client({ locale, services }) {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const isArabic = locale == "ar";
  return (
    <div
      className={`bg-light ${isArabic ? "ar" : ""} py-lg-5`}
      style={{ maxHeight: "800px" }}
    >
      <h1 style={{ textAlign: "center", padding: "30px" }}>
        {t("OUR CORE SERVICES")}
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className={`bg-light ${isArabic ? "ar" : ""}`}
      >
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={0}
          slidesPerView={3}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {services?.map((item, index) => (
            <SwiperSlide key={item.id}>
              <motion.div
                style={{ cursor: "pointer" }}
                className="SERVICES my-5"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: index * 0.4 }}
              >
                <img className="img1" src={item.image} alt={item.image_alt} />
                <div
                  style={{
                    position: "absolute",
                    height: "50%",
                    width: "100%",
                    bottom: "5%",
                    left: "15%",
                  }}
                >
                  <div className="icon">
                    <img src={item.icon} alt="" />
                  </div>
                  <div className="service-border"></div>

                  <div
                    onClick={() => router.push(`/${i18n.language}/services/${item.id}`)}
                    className="service-content"
                  >
                    <h5>
                      {item.title ? item.title[isArabic ? "ar" : "en"] : ""}
                    </h5>
                    <div
                      className="service-description"
                      dangerouslySetInnerHTML={{
                        __html: item.description
                          ? item.description[isArabic ? "ar" : "en"]
                          : "",
                      }}
                    ></div>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </div>
  );
}
