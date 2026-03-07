import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Calendar, BookOpen, Film, Landmark, Briefcase, ArrowRight } from "lucide-react";

const DomeUseCases = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryId: string) => {
    window.scrollTo(0, 0);
    navigate(`/category/${categoryId}?size=L`);
  };

  const categories = [
    {
      id: "events",
      title: "Мероприятия",
      description: "Фестивали, выставки, презентации",
      image: "/img/post1.jpg",
      icon: <Calendar className="h-5 w-5 text-teal-300" />
    },
    {
      id: "science",
      title: "Наука",
      description: "Планетарии, научные визуализации",
      image: "/img/post2.jpg",
      icon: <BookOpen className="h-5 w-5 text-teal-300" />
    },
    {
      id: "culture",
      title: "Культура",
      description: "Музеи, выставки, галереи искусства",
      image: "/img/post3.jpg",
      icon: <Landmark className="h-5 w-5 text-teal-300" />
    },
    {
      id: "business",
      title: "Бизнес",
      description: "Корпоративные мероприятия, тренинги",
      image: "/img/post4.jpg",
      icon: <Briefcase className="h-5 w-5 text-teal-300" />
    }
  ];

  return (
    <section className="section section-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-teal-200">
            Варианты использования
          </h2>
          <p className="text-purple-200 max-w-2xl mx-auto">
            Купол L идеально подходит для различных целей благодаря своей вместительности,
            продуманной акустике и качественному проекционному оборудованию.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div key={category.id} onClick={() => handleCategoryClick(category.id)} className="cursor-pointer">
              <Card
                className="h-full hover-scale overflow-hidden border border-white/20 hover:border-teal-400/50 transition-colors"
                style={{
                  backgroundColor: 'rgb(40,20,40)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <div className="relative">
                  <AspectRatio ratio={16/9}>
                    <img
                      src={category.image}
                      alt={category.title}
                      className="object-cover w-full h-full"
                    />
                  </AspectRatio>
                </div>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    {category.icon}
                    <CardTitle className="text-white">{category.title}</CardTitle>
                  </div>
                  <CardDescription className="text-purple-200">{category.description}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Button className="w-full bg-gradient-to-r from-teal-400 to-purple-500 hover:from-teal-500 hover:to-purple-600 text-white">
                    Узнать больше <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DomeUseCases;
