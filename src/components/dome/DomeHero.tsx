import React from "react";
import { useParams } from "react-router-dom";
import { Building } from "lucide-react";
import { Button } from "@/components/ui/button";

// Dome sizes data
const domeSizesData = {
  s: {
    name: "Купол S",
    description: "Компактное решение для небольших мероприятий",
    diameter: "3-6м",
    height: "3м",
    capacity: "10-25 человек (стоя), 4-16 (сидя)"
  },
  m: {
    name: "Купол M",
    description: "Оптимальный выбор для средних групп",
    diameter: "7-12м",
    height: "4.2-6.5м",
    capacity: "40-140 человек (стоя), 20-60 (сидя)"
  },
  l: {
    name: "Купол L",
    description: "Идеальное решение для масштабных мероприятий",
    diameter: "14-16м",
    height: "7.3-8.7м",
    capacity: "160-260 человек (стоя), 80-133 (сидя)"
  },
  xl: {
    name: "Купол XL",
    description: "Максимальное пространство для крупных событий",
    diameter: "21-35м",
    height: "11.5-18.5м",
    capacity: "410-1500 человек (стоя), 213-700 (сидя)"
  }
};

const DomeHero = () => {
  const { size } = useParams<{ size: string }>();
  const domeSize = size?.toLowerCase() || "l";
  const domeData = domeSizesData[domeSize as keyof typeof domeSizesData] || domeSizesData.l;

  return (
    <section className="relative h-auto md:h-[450px] overflow-hidden section-dark pt-12 md:pt-0">
      <div className="container mx-auto px-4 py-8 md:py-0 h-full flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <div
            className="bg-slate-900/50 border border-white/20 text-white rounded-2xl overflow-hidden hover:border-teal-300/50 transition-all duration-300 transform hover:-translate-y-2 shadow-lg hover:shadow-xl p-4 md:p-6 text-center"
          >
          <h1 className="text-2xl md:text-3xl font-bold mb-2 md:mb-3 text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-teal-200">
            {domeData.name}
          </h1>
          <p className="text-base md:text-lg text-purple-100 mb-3 md:mb-4 line-clamp-2">
            {domeData.description}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 mb-3 md:mb-4 mx-auto">
            <div
              className="flex items-center bg-white/10 rounded-full py-1 px-3 md:px-4 text-sm md:text-base"
            >
              <Building className="h-4 w-4 md:h-5 md:w-5 text-teal-300 mr-2" />
              <span className="text-purple-100 text-sm md:text-base">Диаметр: {domeData.diameter}</span>
            </div>
            <div
              className="flex items-center bg-white/10 rounded-full py-1 px-3 md:px-4 text-sm md:text-base"
            >
              <Building className="h-4 w-4 md:h-5 md:w-5 text-teal-300 mr-2" />
              <span className="text-purple-100 text-sm md:text-base">Высота: {domeData.height}</span>
            </div>
            <div
              className="flex items-center bg-white/10 rounded-full py-1 px-3 md:px-4 text-sm md:text-base"
            >
              <Building className="h-4 w-4 md:h-5 md:w-5 text-teal-300 mr-2" />
              <span className="text-purple-100 text-sm md:text-base">Вместимость: {domeData.capacity}</span>
            </div>
          </div>
        </div>
        <div className="h-64 md:h-80 w-full mt-6 md:mt-0">
          <img
            src={`/img/${domeSize}_dome.png`}
            alt={`Фотография купола ${domeData.name}`}
            className="object-contain w-full h-full"
          />
        </div>
      </div>
      </div>

    </section>
  );
};

export default DomeHero;