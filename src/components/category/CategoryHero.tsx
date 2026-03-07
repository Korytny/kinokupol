
import React from "react";
import { useParams } from "react-router-dom";

const CategoryHero = () => {
  const { category } = useParams<{ category: string }>();

  const categoryData = {
    events: {
      title: "Мероприятия в куполе",
      description: "Превратите любое событие в незабываемое приключение. Наши купольные пространства идеально подходят для фестивалей, концертов, выставок и частных вечеринок, предлагая полное погружение и уникальную атмосферу.",
      image: "/img/L/7.jpg"
    },
    science: {
      title: "Наука под куполом",
      description: "Погрузитесь в мир знаний с помощью передовых технологий визуализации. Идеально для планетариев, образовательных центров и научных конференций, где сложные концепции оживают на 360-градусном экране.",
      image: "/img/XL/10.jpg"
    },
    entertainment: {
      title: "Развлечения в куполе",
      description: "Создайте уникальное развлекательное пространство, которое удивит каждого гостя. От иммерсивных кинопоказов до интерактивных игр и шоу — наши купола предлагают безграничные возможности для веселья и отдыха.",
      image: "/img/XL/8.JPG"
    },
    culture: {
      title: "Культурные проекты",
      description: "Новый взгляд на искусство и культуру через призму купольных технологий. Организуйте выставки, театральные постановки, концерты и перформансы в уникальной атмосфере, где каждый зритель становится частью произведения.",
      image: "/img/L/12.jpg"
    },
    business: {
      title: "Бизнес-решения",
      description: "Инновационные пространства для ваших бизнес-задач и корпоративных мероприятий. Запускайте продукты, проводите конференции и создавайте незабываемые презентации, которые оставят яркое впечатление у клиентов и партнеров.",
      image: "/img/L/5.jpg"
    }
  };

  const data = categoryData[category as keyof typeof categoryData] || categoryData.events;

  return (
    <section className="relative h-[500px] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${data.image}')`
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
          {data.title}
        </h1>
        <p className="text-xl text-white/90 max-w-2xl animate-fade-in">
          {data.description}
        </p>
      </div>
    </section>
  );
};

export default CategoryHero;
