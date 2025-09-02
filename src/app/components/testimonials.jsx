"use client";

import { useState } from "react";
import Slider from "react-slick";
import Image from "next/image";
import { FaPlay } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const videos = [
  {
    id: "dKf5rBwV8O8?si=Skbk7dXlO8x8FlLY", 
    thumbnail: "/assets/images/home/review-thumbnail-1.webp",
  },
  {
    id: "KvDO98faneE?si=QiDUtYO-tY7sBVYG",
    thumbnail: "/assets/images/home/review-thumbnail-2.webp",
  },
  {
    id: "wh_pMS2w-Nc?si=G5Y0jC9khhLehtqM",
    thumbnail: "/assets/images/home/review-thumbnail-3.webp",
  },
  {
    id: "DpQXR6-FxGo?si=5xz43pm8klMZrD8V",
    thumbnail: "/assets/images/home/review-thumbnail-4.webp",
  },
];

export default function Testimonials() {
  const [playingVideos, setPlayingVideos] = useState(
    new Array(videos.length).fill(false)
  );

  const handlePlay = (index) => {
    const updatedStates = [...playingVideos];
    updatedStates[index] = true;
    setPlayingVideos(updatedStates);
  };

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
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
    <section>
      <div className="container text-center py-12">
        <h3 className="text-[#1f4f97]">Testimonials</h3>
        <h2 className="text-4xl mb-8">Client Reviews</h2>

        <Slider {...settings}>
          {videos.map((video, index) => (
            <div
              key={index}
              className="relative aspect-video w-full max-w-xl mx-auto px-2"
            >
              {!playingVideos[index] ? (
                <div
                  className="relative cursor-pointer"
                  onClick={() => handlePlay(index)}
                >
                  <Image
                    src={video.thumbnail}
                    width={328}
                    height={324}
                    alt="Video Thumbnail"
                    className="w-full h-full object-cover rounded"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/80 p-4 rounded-full shadow-lg text-black">
                      <FaPlay />
                    </div>
                  </div>
                </div>
              ) : (
                <iframe
                  className="w-full h-full rounded"
                  src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
                  title="YouTube video testimonial"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              )}
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
