"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { banners } from "@/data/products";
import "swiper/css";
import "swiper/css/pagination";

export default function BannerSlider() {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      slidesPerView={1}
      loop
      speed={700}
      autoplay={{ delay: 2800, disableOnInteraction: false }}
      pagination={{ clickable: true }}
      className="festival-swiper"
    >
      {banners.map((banner, index) => (
        <SwiperSlide key={banner.id}>
          <article className={`banner-card banner-${banner.theme}`}>
            <div className="banner-image-wrap">
              <Image
                src={banner.image}
                alt={banner.title}
                fill
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(max-width: 480px) 100vw, 460px"
              />
              <div className="banner-copy">
                <h3>{banner.title}</h3>
                <p>{banner.subtitle}</p>
                <Link href={banner.href || "/categories"} className="cta-btn">
                  {banner.cta}
                </Link>
              </div>
            </div>
          </article>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
