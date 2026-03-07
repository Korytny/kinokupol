import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import DomeGallery from "./DomeGallery";

const domeImages: Record<string, { src: string; alt: string }[]> = {
  s: [
    { src: "/img/S/1.jpg", alt: "Фото купола S 1" },
    { src: "/img/S/2.jpg", alt: "Фото купола S 2" },
    { src: "/img/S/3.jpg", alt: "Фото купола S 3" },
    { src: "/img/S/4.jpg", alt: "Фото купола S 4" },
    { src: "/img/S/5.jpg", alt: "Фото купола S 5" },
    { src: "/img/S/6.jpg", alt: "Фото купола S 6" },
    { src: "/img/S/7.jpg", alt: "Фото купола S 7" },
    { src: "/img/S/8.jpg", alt: "Фото купола S 8" },
    { src: "/img/S/9.jpeg", alt: "Фото купола S 9" },
    { src: "/img/S/10.jpg", alt: "Фото купола S 10" },
    { src: "/img/S/11.jpg", alt: "Фото купола S 11" },
    { src: "/img/S/12.JPG", alt: "Фото купола S 12" },
  ],
  m: [
    { src: "/img/M/1.jpg", alt: "Фото купола M 1" },
    { src: "/img/M/2.jpg", alt: "Фото купола M 2" },
    { src: "/img/M/3.jpg", alt: "Фото купола M 3" },
    { src: "/img/M/4.jpg", alt: "Фото купола M 4" },
    { src: "/img/M/6.jpg", alt: "Фото купола M 6" },
    { src: "/img/M/7.jpg", alt: "Фото купола M 7" },
    { src: "/img/M/8.JPG", alt: "Фото купола M 8" },
    { src: "/img/M/9.jpeg", alt: "Фото купола M 9" },
    { src: "/img/M/10.jpeg", alt: "Фото купола M 10" },
    { src: "/img/M/11.jpg", alt: "Фото купола M 11" },
    { src: "/img/M/12.jpg", alt: "Фото купола M 12" },
    { src: "/img/M/13.jpeg", alt: "Фото купола M 13" },
  ],
  l: [
    { src: "/img/L/1.jpg", alt: "Фото купола L 1" },
    { src: "/img/L/2.jpg", alt: "Фото купола L 2" },
    { src: "/img/L/3.jpg", alt: "Фото купола L 3" },
    { src: "/img/L/4.jpg", alt: "Фото купола L 4" },
    { src: "/img/L/5.jpg", alt: "Фото купола L 5" },
    { src: "/img/L/6.PNG", alt: "Фото купола L 6" },
    { src: "/img/L/7.jpg", alt: "Фото купола L 7" },
    { src: "/img/L/8.jpg", alt: "Фото купола L 8" },
    { src: "/img/L/9.jpeg", alt: "Фото купола L 9" },
    { src: "/img/L/10.jpg", alt: "Фото купола L 10" },
    { src: "/img/L/11.jpeg", alt: "Фото купола L 11" },
    { src: "/img/L/12.jpg", alt: "Фото купола L 12" },
  ],
  xl: [
    { src: "/img/XL/1.png", alt: "Фото купола XL 1" },
    { src: "/img/XL/2.jpg", alt: "Фото купола XL 2" },
    { src: "/img/XL/3.jpg", alt: "Фото купола XL 3" },
    { src: "/img/XL/4.jpg", alt: "Фото купола XL 4" },
    { src: "/img/XL/5.jpg", alt: "Фото купола XL 5" },
    { src: "/img/XL/6.JPG", alt: "Фото купола XL 6" },
    { src: "/img/XL/7.jpg", alt: "Фото купола XL 7" },
    { src: "/img/XL/8.JPG", alt: "Фото купола XL 8" },
    { src: "/img/XL/9.jpg", alt: "Фото купола XL 9" },
    { src: "/img/XL/10.jpg", alt: "Фото купола XL 10" },
    { src: "/img/XL/11.jpeg", alt: "Фото купола XL 11" },
    { src: "/img/XL/12.jpg", alt: "Фото купола XL 12" },
    { src: "/img/XL/13.jpeg", alt: "Фото купола XL 13" },
    { src: "/img/XL/14.jpg", alt: "Фото купола XL 14" },
    { src: "/img/XL/15.jpeg", alt: "Фото купола XL 15" },
  ],
};

const domeNames: Record<string, string> = {
  s: "Купол S",
  m: "Купол M",
  l: "Купол L",
  xl: "Купол XL",
};

const DomeShowcase = () => {
  const { size } = useParams<{ size: string }>();
  const domeSize = size?.toLowerCase() || "l";
  const images = domeImages[domeSize] || domeImages.l;
  const domeName = domeNames[domeSize] || "Купол";

  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const openGallery = (index: number) => {
    setSelectedImageIndex(index);
    setIsGalleryOpen(true);
  };

  const closeGallery = () => {
    setIsGalleryOpen(false);
  };

  return (
    <section className="section section-dark">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-teal-200">
          Фотогалерея {domeName}
        </h2>
        <p className="text-center text-purple-100 mb-12 max-w-3xl mx-auto">
          Оцените возможности нашего {domeName.toLowerCase()} через галерею реализованных проектов.
          Каждое изображение демонстрирует универсальность и впечатляющие масштабы.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {images.map((image, index) => (
            <div
              key={index}
              onClick={() => !isMobile && openGallery(index)}
              className={`overflow-hidden rounded-xl aspect-video border border-white/20 transition-all duration-300 ${
                isMobile ? '' : 'hover:scale-105 cursor-pointer'
              }`}
              style={{
                backgroundColor: 'rgb(40,20,40)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
      <DomeGallery
        images={images}
        isOpen={isGalleryOpen}
        onClose={closeGallery}
        initialIndex={selectedImageIndex}
      />
    </section>
  );
};

export default DomeShowcase;
