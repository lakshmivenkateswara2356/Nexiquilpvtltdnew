import { useState } from "react";
import customerImg from "../../../Assets/personimg.png";

type Testimonial = {
  id: number;
  name: string;
  role: string;
  image: string;
  review: string;
};

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Aisha R.",
    role: "Fitness Enthusiast",
    image: customerImg,
    review:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore."
  },
  {
    id: 2,
    name: "Rahul K.",
    role: "Gym Trainer",
    image: customerImg,
    review:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
  },
  {
    id: 3,
    name: "Sophia L.",
    role: "Nutrition Coach",
    image: customerImg,
    review:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."
  },
  {
    id: 4,
    name: "Daniel M.",
    role: "Athlete",
    image: customerImg,
    review:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim."
  }
];

export default function CustomersSection() {
  const [index, setIndex] = useState(0);

  const visibleCards = 2;
  const maxIndex = testimonials.length - visibleCards;

  const prev = () => {
    setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const next = () => {
    setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section className="py-16 sm:py-24 bg-[#f7f7f7]">

      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-10 sm:mb-14">

          <div className="flex items-center gap-4">
            <div className="w-[2px] h-12 sm:h-16 bg-red-500 relative">
              <span className="absolute -bottom-2 -left-[5px] w-3 h-3 bg-red-500 rounded-full"></span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              Our <span className="text-[#CC0000]">Customers</span>
            </h2>
          </div>

          <div className="hidden md:block w-px h-10 bg-gray-300"></div>

          <p className="text-gray-600 text-sm sm:text-base max-w-md leading-relaxed">
            CALOR’YE HIVE is a unified lifestyle platform combining
            <span className="text-red-500 font-semibold">
              {" "}NUTRITION, STYLE, and EXPERIENCES.
            </span>
          </p>

        </div>


        {/* Carousel */}
        <div className="relative overflow-hidden">

          <div
            className="flex transition-transform duration-500"
            style={{
              transform: `translateX(-${index * 100}%)`
            }}
          >
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="w-full sm:w-1/2 flex-shrink-0 px-2 sm:px-4"
              >
                <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl flex flex-col sm:flex-row overflow-hidden h-full">

                  {/* Image */}
                  <div className="w-full sm:w-1/2 relative min-h-[220px] sm:min-h-[280px]">

                    <img
                      src={item.image}
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-md text-white p-4 sm:p-6 rounded-t-2xl sm:rounded-t-3xl">
                      <h4 className="font-semibold text-lg sm:text-xl">{item.name}</h4>
                      <p className="text-xs sm:text-sm opacity-90">{item.role}</p>
                    </div>

                  </div>

                  {/* Content */}
                  <div className="p-6 sm:p-[40px] flex-1 flex flex-col justify-between">

                    <div>
                      <div className="text-red-400 text-4xl sm:text-6xl font-bold mb-2 sm:mb-4">”</div>

                      <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                        {item.review}
                      </p>
                    </div>

                    <div className="flex gap-1 mt-4 sm:mt-8 text-yellow-400 text-base sm:text-lg">
                      ★★★★★
                    </div>

                  </div>

                </div>
              </div>
            ))}
          </div>


          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-10">

            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border flex items-center justify-center bg-white"
            >
              ←
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {Array.from({ length: testimonials.length - 1 }).map((_, i) => (
                <span
                  key={i}
                  className={`w-3 h-3 rounded-full ${
                    i === index ? "bg-red-500" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border flex items-center justify-center bg-white"
            >
              →
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}