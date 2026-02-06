import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Users, Building, ArrowRight } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const domeSizes = [
  {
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
    images: [
      "/img/s_dome_gallery_1.jpg",
      "/img/s_dome_gallery_2.jpg",
      "/img/s_dome_gallery_3.jpg",
      "/img/s_dome_gallery_4.jpg",
      "/img/s_dome_gallery_5.jpg"
    ]
  },
  {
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
    images: ["/img/m_dome_gallery_1.jpg", "/img/m_dome_gallery_2.jpg"]
  },
  {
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
    images: [
      "/img/l_dome_gallery_1.jpg",
      "/img/l_dome_gallery_2.jpg",
      "/img/l_dome_gallery_3.jpg",
      "/img/l_dome_gallery_4.jpg",
      "/img/l_dome_gallery_5.jpg",
      "/img/l_dome_gallery_6.jpg",
      "/img/l_dome_gallery_7.jpg",
      "/img/l_dome_gallery_8.jpg",
      "/img/l_dome_gallery_9.jpg",
      "/img/l_dome_gallery_10.jpg",
      "/img/l_dome_gallery_11.jpg",
      "/img/l_dome_gallery_12.jpg",
      "/img/l_dome_gallery_13.jpg"
    ]
  },
  {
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
    images: [
      "/img/xl_dome_gallery_1.jpg",
      "/img/xl_dome_gallery_2.jpg",
      "/img/xl_dome_gallery_3.jpg",
      "/img/xl_dome_gallery_4.jpg",
      "/img/xl_dome_gallery_5.jpg",
      "/img/xl_dome_gallery_6.jpg",
      "/img/xl_dome_gallery_7.jpg",
      "/img/xl_dome_gallery_8.jpg",
      "/img/xl_dome_gallery_9.jpg",
      "/img/xl_dome_gallery_10.jpg"
    ]
  }
];

const DomeSizesSection = () => {
  return (
    <section id="dome-sizes" className="section section-dark">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-teal-200 block mx-auto w-fit">
            Размеры куполов
          </h2>
          <p className="text-purple-200 max-w-2xl mx-auto text-center">
            Выберите идеальный размер купола для вашего мероприятия, от компактного для небольших групп
            до впечатляющего XL-купола для масштабных событий
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {domeSizes.map((dome) => (
            <Card 
              key={dome.id}
              className="h-full bg-slate-900/50 border border-white/20 text-white rounded-2xl overflow-hidden flex flex-col hover:border-teal-300/50 transition-all duration-300 transform hover:-translate-y-2 shadow-lg hover:shadow-xl"
            >
              <div className="relative">
                <Carousel className="w-full" opts={{ loop: true }}>
                  <CarouselContent>
                    {dome.images.map((image, index) => (
                      <CarouselItem key={index}>
                        <AspectRatio ratio={16/9}>
                          <img 
                            src={image} 
                            alt={`${dome.name} - фото ${index + 1}`}
                            className="object-cover w-full h-full"
                          />
                        </AspectRatio>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  {dome.images.length > 1 && (
                    <>
                      <CarouselPrevious className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white border-none hover:bg-black/75" />
                      <CarouselNext className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white border-none hover:bg-black/75" />
                    </>
                  )}
                </Carousel>
                <div className="absolute top-2 right-2 bg-gradient-to-r from-teal-400 to-purple-500 text-white px-3 py-1 rounded-full text-sm z-10">
                  {dome.id.toUpperCase()}
                </div>
              </div>
              <CardHeader className="pt-6">
                <CardTitle className="text-white text-center">{dome.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 p-6 flex-grow">
                <div className="bg-white/5 p-3 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-teal-300" />
                    <span className="text-sm text-purple-100">Вместимость (стоя): {dome.capacity_standing}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-teal-300" />
                    <span className="text-sm text-purple-100">Вместимость (сидя): {dome.capacity_seated}</span>
                  </div>
                </div>
                <div className="bg-white/5 p-3 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Building className="h-4 w-4 text-teal-300" />
                    <span className="text-sm text-purple-100">Диаметр: {dome.diameter}, Высота: {dome.height}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-purple-100 ml-6">Площадь: {dome.area}</span>
                  </div>
                </div>
                <div className="bg-white/5 p-3 rounded-lg">
                  <p className="text-sm text-purple-100">Проекторы: {dome.projectors}</p>
                  <p className="text-sm text-purple-100">Звук: {dome.sound}</p>
                  <p className="text-sm text-purple-100">Кондиционирование: {dome.air_conditioning}</p>
                </div>
                 <div className="bg-white/5 p-3 rounded-lg">
                  <p className="text-sm text-purple-100">Монтаж: {dome.assembly_time}</p>
                  <p className="text-sm text-purple-100">Демонтаж: {dome.disassembly_time}</p>
                  <p className="text-sm text-purple-100">Электропитание: {dome.power_supply}</p>
                </div>
              </CardContent>
              <CardFooter>
                <Link to={`/dome/${dome.id}`} className="w-full">
                  <Button className="w-full bg-gradient-to-r from-teal-400 to-purple-500 hover:from-teal-500 hover:to-purple-600 text-white">
                    Подробнее <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DomeSizesSection;