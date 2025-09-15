"use client";

import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const images = [
  {
    thumbnail: "/assets/images/reviews/1.webp",
  },
  {
    thumbnail: "/assets/images/reviews/2.webp",
  },
  {
    thumbnail: "/assets/images/reviews/3.webp",
  },
  {
    thumbnail: "/assets/images/reviews/4.webp",
  },
  {
    thumbnail: "/assets/images/reviews/5.webp",
  },
  {
    thumbnail: "/assets/images/reviews/6.webp",
  },
  {
    thumbnail: "/assets/images/reviews/7.webp",
  },
  {
    thumbnail: "/assets/images/reviews/8.webp",
  },
  {
    thumbnail: "/assets/images/reviews/9.webp",
  },
  {
    thumbnail: "/assets/images/reviews/10.webp",
  },
  {
    thumbnail: "/assets/images/reviews/11.webp",
  },
  {
    thumbnail: "/assets/images/reviews/12.webp",
  },
  {
    thumbnail: "/assets/images/reviews/13.webp",
  },
];
const images1 = [
  {
    thumbnail: "/assets/images/reviews/14.webp",
  },
  {
    thumbnail: "/assets/images/reviews/15.webp",
  },
  {
    thumbnail: "/assets/images/reviews/16.webp",
  },
  {
    thumbnail: "/assets/images/reviews/17.webp",
  },
  {
    thumbnail: "/assets/images/reviews/18.webp",
  },
  {
    thumbnail: "/assets/images/reviews/19.webp",
  },
  {
    thumbnail: "/assets/images/reviews/20.webp",
  }
];

export default function TrustpilotReviews() {
  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className=" flex flex-col gap-12 py-16">
      <Slider {...settings} className="my-custom-slider">
        {images.map((img, index) => (
          <div key={index} className="px-2 ">
            <Image
              src={img.thumbnail}
              width={328}
              height={324}
              alt={`Trustpilot review image ${index + 1}`}
            />
          </div>
        ))}
      </Slider>

      <Slider {...settings} className="my-custom-slider">
        {images1.map((img, index) => (
          <div key={index} className="px-2 ">
            <Image
              src={img.thumbnail}
              width={328}
              height={324}
              alt={`Trustpilot review image ${index + 1}`}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}
