import Cardimg1 from "../../../Assets/Rectangle 34625316 (2).png";
import Cardimg2 from "../../../Assets/Rectangle 34625316 (1).png";
import Cardimg3 from "../../../Assets/Rectangle 34625317.png";
import Cardimg4 from "../../../Assets/fashioneven.png";

export default function ExploreSection() {

  const exploreCards = [
    {
      id: 1,
      title: "Appointments",
      description: "Discover Events, Activities And Lifestyle Experiences",
      image: Cardimg3,
      button: "Comming soon.."
    },
    {
      id: 2,
      title: "Eat Smart Live Better",
      description: "Eat Smart — Subscribe Or Order Fresh In Minutes",
      image: Cardimg1,
      button: "Comming soon.."
    },
    {
      id: 3,
      title: "Style That Speaks",
      description: "Explore Exclusive Drops And Street Fashion",
      image: Cardimg2,
      button: "Comming soon.."
    },
    {
      id: 4,
      title: "Experiences That Inspire",
      description: "Discover Events, Activities And Lifestyle Experiences",
      image: Cardimg4,
      button: "Awaits"
    },
  ];

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-8 md:px-10 bg-[#f7f7f7] overflow-hidden">

      {/* background pattern */}
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,#eaeaea_1px,transparent_1px)] [background-size:30px_30px]" />

      <div className="relative max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-10 sm:mb-16">

          <div className="flex items-center gap-4">
            <div className="w-[2px] h-12 sm:h-16 bg-red-500 relative">
              <span className="absolute -bottom-3 -left-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-snug">
              Explore Your <br className="hidden sm:inline" /> Lifestyle Hive
            </h2>
          </div>

          <div className="hidden md:block w-px h-10 bg-gray-300"></div>

          <p className="text-gray-600 text-sm sm:text-base max-w-md leading-relaxed">
            CALOR'YE HIVE is a unified lifestyle platform combining
            <span className="text-red-500 font-semibold">
              {" "}NUTRITION, STYLE, and EXPERIENCES.
            </span>
          </p>

        </div>


        {/* Scrollable Cards */}
        <div className="flex gap-4 sm:gap-8 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6">

          {exploreCards.map((card) => (
            <div
              key={card.id}
              className="w-[85vw] sm:w-[480px] md:w-[650px] h-[340px] sm:h-[390px] snap-start p-4 sm:p-6 relative rounded-2xl sm:rounded-3xl overflow-hidden group flex-shrink-0 transition-all duration-500 
  shadow-lg hover:shadow-[0_0_40px_rgba(255,80,0,0.6)]"
            >

              {/* Card Image */}
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/90 via-black/50 to-transparent backdrop-blur-[2px]"></div>

              {/* Content */}
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8 text-white z-10">

                <h3 className="text-xl sm:text-2xl md:text-[29px] font-semibold leading-tight">
                  {card.title}
                </h3>

                <p className="text-white/80 mt-2 text-xs sm:text-sm line-clamp-2">
                  {card.description}
                </p>

                {/* Button */}
                <button className="mt-4 sm:mt-6 flex items-center justify-between w-full bg-[#f2f2f2] text-black px-5 sm:px-6 py-1.5 sm:py-2 rounded-full shadow-md border-b-4 border-red-500 hover:scale-[1.02] hover:bg-[#CC0000] hover:text-white hover:border-white transition">

                  <span className="text-xs sm:text-sm font-medium">
                    {card.button}
                  </span>

                  <span className="text-base sm:text-lg">→</span>

                </button>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}