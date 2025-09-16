"use client";

import Link from "next/link";
import Image from "next/image";
import Slider from "react-slick";
import "./home-carousel.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function HomeCarousel() {
  //  Inner slider config
  const InnerSliderSettings = () => ({
    customPaging: (i) => (
      <a aria-label={`Thumbnail ${i + 1}`} className="w-14">
        <Image
          alt={`Thumbnail ${i + 1}`}
          width={330}
          height={225}
          src={`/assets/images/home/carousel-${i + 1}.webp`}
        />
      </a>
    ),
    dots: true,
    dotsClass: "slick-dots slick-thumb my-dot-width",
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 1800,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          dots: false,
        },
      },
    ],
  });

  // Outer slider config
  const outerSliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  //  Patch data
  const patchSlides = [
    {
      imageNumbers: [1, 2, 3, 4, 5],
      title: "Embroidered Patches",
      price: "Price: Starting From $6.15",
      url: "/embroidered-patches",
      description:
        "Custom Embroidered Patches are carefully crafted designs stitched onto fabric. They’re perfect for uniforms, hats, or everyday use – offering a classic and durable style.",
    },
    {
      imageNumbers: [6, 7, 8, 9, 10],
      title: "Chenille Patches",
      price: "Price: Starting From $3.15",
      url: "/chenille-patches",
      description:
        "Chenille patches are made with soft, textured threads for a premium feel. They’re ideal for logos, team jackets, or fashion brands looking for a bold, standout look.",
    },
    {
      imageNumbers: [11, 12, 13, 14, 15],
      title: "Leather Patches",
      price: "Price: Starting From $1.15",
      url: "/leather-patches",
      description:
        "Crafted from real leather, these patches are perfect for adding a rugged and classy look to bags, jackets, or biker gear. They’re strong, stylish, and timeless.",
    },
  ];

  return (
    <section className="bg-gray-50 py-12">
      <div className="container flex justify-center py-10">
        <div className="w-3/4">
          <Slider {...outerSliderSettings}>
            {patchSlides.map((patch, index) => (
              <div key={index}>
                <div className="bg-[#cadfff] bg-[url('/assets/images/carousel-bg.webp')] bg-cover bg-top-right bg-no-repeat rounded-xl p-6 md:p-10 flex flex-col md:flex-row gap-8 items-center">
                  {/* Left: Image Slider */}
                  <div className="w-full md:w-1/2">
                    <Slider {...InnerSliderSettings()}>
                      {patch.imageNumbers.map((num) => (
                        <div key={num}>
                          <div className="flex justify-center items-center">
                            <Image
                              src={`/assets/images/home/carousel-${num}.webp`}
                              alt={`Patch Style ${num}`}
                              width={330}
                              height={225}
                              className="text-center"
                            />
                          </div>
                        </div>
                      ))}
                    </Slider>
                  </div>

                  {/* Right: Text Content */}
                  <div className="w-full md:w-1/2 text-[#1f4f97] text-center md:text-left  space-y-2">
                    <h3 className="text-2xl md:text-3xl font-bold mb-4">
                      {patch.title}
                    </h3>
                    <p className="text-sm md:text-base leading-relaxed text-black">
                      {patch.description}
                    </p>
                    <h4 className=" text-[18px] leading-relaxed ">
                      {patch.price}
                    </h4>
                    <Link
                      href={patch.url}
                      className="px-8 py-2 rounded-md bg-[#fcb200] duration-200 text-black hover:text-[#fcb200] hover:bg-[#1f4f97]"
                    >
                      See More Patches
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
