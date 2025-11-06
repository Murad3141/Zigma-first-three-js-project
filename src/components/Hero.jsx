import React, { useEffect, useRef, useState } from "react";
import Button from "./Button";
import { TiLocationArrow } from "react-icons/ti";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [hasClicked, setHasClicked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadedVideos, setLoadedVideos] = useState(0);

  const totalVideos = 3; // real fayl sayına görə (hero-1, hero-2, hero-3)
  const nextVdRef = useRef(null);
  const currentVdRef = useRef(null);

  const upcomingVideoIndex = (currentIndex % totalVideos) + 1;

  const handleMiniVdClick = () => {
    setHasClicked(true);
    setCurrentIndex(upcomingVideoIndex);
  };

  const handleVideoLoad = () => {
    setLoadedVideos((prev) => prev + 1);
  };

  // 🔹 Loading bitməsi üçün düzəldilmiş məntiq
  useEffect(() => {
    if (loadedVideos >= totalVideos) {
      const timeout = setTimeout(() => setIsLoading(false), 300); // azca gecikmə ilə yumşaq keçid
      return () => clearTimeout(timeout);
    }
  }, [loadedVideos]);

  // 🔹 Video keçid animasiyası
  useGSAP(
    () => {
      if (hasClicked) {
        gsap.set("#next-video", { visibility: "visible" });
        gsap.to("#next-video", {
          transformOrigin: "center center",
          scale: 1,
          width: "100%",
          height: "100%",
          duration: 1,
          ease: "power1.inOut",
          onStart: () => nextVdRef.current?.play(),
        });
        gsap.from("#current-video", {
          transformOrigin: "center center",
          scale: 0,
          duration: 1.5,
          ease: "power1.inOut",
        });
      }
    },
    { dependencies: [currentIndex], revertOnUpdate: true }
  );

  // 🔹 Scroll animasiyası
  useGSAP(() => {
    gsap.set("#video-frame", {
      clipPath: "polygon(14% 0, 72% 0, 88% 90%, 0 95%)",
      borderRadius: "0% 0% 40% 10%",
    });
    gsap.from("#video-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0% 0% 0% 0%",
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#video-frame",
        start: "center center",
        end: "bottom center",
        scrub: true,
      },
    });
  });

  const getVideoSrc = (index) => `/videos/hero-${index}.mp4`;

  return (
    <div className="relative h-dvh w-screen overflow-x-hidden">
      {/* 🔸 LOADING ekranı */}
      {isLoading && (
        <div className="flex items-center justify-center absolute inset-0 z-[100] bg-violet-50">
          <div className="flex gap-2">
            <div className="size-4 animate-bounce bg-violet-400 rounded-full [animation-delay:-0.3s]"></div>
            <div className="size-4 animate-bounce bg-violet-500 rounded-full [animation-delay:-0.15s]"></div>
            <div className="size-4 animate-bounce bg-violet-600 rounded-full"></div>
          </div>
        </div>
      )}

      {/* 🔹 Video sahəsi */}
      <div
        id="video-frame"
        className="relative z-10 h-dvh w-screen overflow-hidden rounded-lg bg-blue-75"
      >
        <div>
          {/* 🔸 Mini video (klik üçün) */}
          <div className="mask-clip-path absolute top-1/2 left-1/2 z-50 size-64 -translate-x-1/2 -translate-y-1/2 cursor-pointer overflow-hidden rounded-lg">
            <div
              onClick={handleMiniVdClick}
              className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100"
            >
              <video
                ref={currentVdRef}
                src={getVideoSrc(upcomingVideoIndex)}
                loop
                muted
                id="current-video"
                className="size-64 origin-center scale-150 object-cover object-center"
                onLoadedData={handleVideoLoad}
              />
            </div>
          </div>

          {/* 🔸 Əsas video qatları */}
          <video
            ref={nextVdRef}
            src={getVideoSrc(currentIndex)}
            loop
            muted
            id="next-video"
            className="absolute top-1/2 left-1/2 invisible z-20 size-64 -translate-x-1/2 -translate-y-1/2 object-cover object-center"
            onLoadedData={handleVideoLoad}
          />

          <video
            src={getVideoSrc(
              currentIndex === totalVideos - 1 ? 1 : currentIndex
            )}
            autoPlay
            loop
            muted
            className="absolute left-0 top-0 size-full object-cover object-center"
            onLoadedData={handleVideoLoad}
          />
        </div>

        <h1 className='font-[zentry] [font-feature-settings:"ss01"] absolute bottom-5 right-5 z-40 font-black uppercase text-blue-100 text-5xl sm:right-10 sm:text-7xl md:text-9xl lg:text-[12rem]'>
          G<b>a</b>ming
        </h1>

        <div className="absolute left-0 top-0 z-40 size-full">
          <div className="mt-24 px-5 sm:px-10">
            <h1 className='font-[zentry] [font-feature-settings:"ss01"] font-black uppercase text-blue-100 text-6xl sm:text-7xl md:text-9xl lg:text-[12rem]'>
              redifi<b>n</b>e
            </h1>
            <p className="mb-5 max-w-64 font-[robert-regular] text-blue-100">
              Enter the Metagame Layer <br /> Unleash the Play Economy
            </p>
            <Button
              id="Watch trailer"
              title="Watch Trailer"
              leftIcon={<TiLocationArrow />}
              containerClass="bg-yellow-300 flex items-center justify-center gap-1"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
