import React from "react";
import { ArrowRight, Users, Building, Zap, Clock } from "lucide-react";

interface DomeSpec {
  id: string;
  name: string;
  description: string;
  capacity_standing: string;
  capacity_seated: string;
  diameter: string;
  height: string;
  area: string;
  projectors: string;
  sound: string;
  air_conditioning: string;
  assembly_time: string;
  disassembly_time: string;
  power_supply: string;
}

const domeSizes: Record<string, DomeSpec> = {
  s: {
    id: "s",
    name: "Купол S",
    description: "Компактный купол для небольших мероприятий",
    capacity_standing: "10-25",
    capacity_seated: "4-16",
    diameter: "3-6м",
    height: "3м",
    area: "6-28 м²",
    projectors: "4 шт - 3К",
    sound: "5/1",
    air_conditioning: "нет",
    assembly_time: "4 часа",
    disassembly_time: "2 часа",
    power_supply: "220В, 4кВт",
  },
  m: {
    id: "m",
    name: "Купол M",
    description: "Средний купол для мероприятий",
    capacity_standing: "40-140",
    capacity_seated: "20-60",
    diameter: "7-12м",
    height: "4.2-6.5м",
    area: "38-113 м²",
    projectors: "6 шт - от 3 до 4К",
    sound: "5/1",
    air_conditioning: "Есть",
    assembly_time: "6-8 часов",
    disassembly_time: "3 часа",
    power_supply: "380В, 7кВт",
  },
  l: {
    id: "l",
    name: "Купол L",
    description: "Большой купол для масштабных мероприятий",
    capacity_standing: "160-260",
    capacity_seated: "80-133",
    diameter: "14-16м",
    height: "7.3-8.7м",
    area: "154-201 м²",
    projectors: "8-12 шт - от 4 до 5К",
    sound: "7/1",
    air_conditioning: "Есть",
    assembly_time: "16-24 часа",
    disassembly_time: "8 часов",
    power_supply: "380В, 12кВт",
  },
  xl: {
    id: "xl",
    name: "Купол XL",
    description: "Максимальный купол для крупных событий",
    capacity_standing: "410-1500",
    capacity_seated: "213-700",
    diameter: "21-35м",
    height: "11.5-18.5м",
    area: "346-962 м²",
    projectors: "12-24 шт - от 5 до 6К",
    sound: "7/1",
    air_conditioning: "Есть",
    assembly_time: "32-48 часов",
    disassembly_time: "16 часов",
    power_supply: "380В, 20кВт",
  },
};

interface DomeSpecsProps {
  size?: string;
}

const DomeSpecs = ({ size }: DomeSpecsProps) => {
  const domeSpec = size ? domeSizes[size] : domeSizes.m;

  if (!domeSpec) {
    return null;
  }

  return (
    <section className="section section-dark">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-teal-200">
          Технические характеристики
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            className="bg-slate-900/50 border border-white/20 text-white rounded-2xl overflow-hidden hover:border-teal-300/50 transition-all duration-300 transform hover:-translate-y-2 shadow-lg hover:shadow-xl p-6"
          >
            <h3 className="text-xl font-semibold mb-4 text-teal-200 flex items-center gap-2">
              <Building className="h-5 w-5" />
              Размеры
            </h3>
            <ul className="space-y-3 text-purple-100">
              <li className="flex justify-between">
                <span>Диаметр:</span>
                <span className="font-medium">{domeSpec.diameter}</span>
              </li>
              <li className="flex justify-between">
                <span>Высота:</span>
                <span className="font-medium">{domeSpec.height}</span>
              </li>
              <li className="flex justify-between">
                <span>Площадь:</span>
                <span className="font-medium">{domeSpec.area}</span>
              </li>
              <li className="flex justify-between">
                <span>Вместимость (стоя):</span>
                <span className="font-medium">{domeSpec.capacity_standing}</span>
              </li>
              <li className="flex justify-between">
                <span>Вместимость (сидя):</span>
                <span className="font-medium">{domeSpec.capacity_seated}</span>
              </li>
            </ul>
          </div>

          <div
            className="bg-slate-900/50 border border-white/20 text-white rounded-2xl overflow-hidden hover:border-teal-300/50 transition-all duration-300 transform hover:-translate-y-2 shadow-lg hover:shadow-xl p-6"
          >
            <h3 className="text-xl font-semibold mb-4 text-teal-200 flex items-center gap-2">
              <Users className="h-5 w-5" />
              Оборудование
            </h3>
            <ul className="space-y-3 text-purple-100">
              <li className="flex justify-between">
                <span>Проекторы:</span>
                <span className="font-medium">{domeSpec.projectors}</span>
              </li>
              <li className="flex justify-between">
                <span>Звуковая система:</span>
                <span className="font-medium">{domeSpec.sound}</span>
              </li>
              <li className="flex justify-between">
                <span>Кондиционирование:</span>
                <span className="font-medium">{domeSpec.air_conditioning}</span>
              </li>
            </ul>
          </div>

          <div
            className="bg-slate-900/50 border border-white/20 text-white rounded-2xl overflow-hidden hover:border-teal-300/50 transition-all duration-300 transform hover:-translate-y-2 shadow-lg hover:shadow-xl p-6"
          >
            <h3 className="text-xl font-semibold mb-4 text-teal-200 flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Логистика
            </h3>
            <ul className="space-y-3 text-purple-100">
              <li className="flex justify-between">
                <span>Время монтажа:</span>
                <span className="font-medium">{domeSpec.assembly_time}</span>
              </li>
              <li className="flex justify-between">
                <span>Время демонтажа:</span>
                <span className="font-medium">{domeSpec.disassembly_time}</span>
              </li>
              <li className="flex justify-between">
                <span>Электропитание:</span>
                <span className="font-medium">{domeSpec.power_supply}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 text-center">
          <a href="#" className="inline-flex items-center text-teal-300 hover:text-teal-200 font-medium">
            Скачать полную спецификацию <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default DomeSpecs;
