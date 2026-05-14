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
    <section className="relative py-24 px-10 bg-[#f7f7f7] overflow-hidden">

      {/* background pattern */}
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,#eaeaea_1px,transparent_1px)] [background-size:30px_30px]" />

      <div className="relative max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-6 mb-16">

           <div className="w-[2px] h-16 bg-red-500 relative">
  <span className="absolute -bottom-3  -left-1 w-3 h-3 bg-red-500 rounded-full"></span>
</div>

          <h2 className="text-4xl font-bold text-gray-800">
            Explore Your <br /> Lifestyle Hive
          </h2>

          <div className="w-px h-10 bg-gray-300"></div>

          <p className="text-gray-600 max-w-md leading-relaxed">
            CALOR'YE HIVE is a unified lifestyle platform combining
            <span className="text-red-500 font-semibold">
              {" "}NUTRITION, STYLE, and EXPERIENCES.
            </span>
          </p>

        </div>


        {/* Scrollable Cards */}
        <div className="flex gap-10 overflow-x-auto scroll-smooth snap-x snap-mandatory  pb-6">

          {exploreCards.map((card) => (
            <div
              key={card.id}
             className="w-[650px] h-[390px] snap-start p-[20px] relative rounded-3xl overflow-hidden group flex-shrink-0 transition-all duration-500 
  shadow-lg hover:shadow-[0_0_40px_rgba(255,80,0,0.6)]"
            >

              {/* Card Image */}
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute bottom-0 w-full p-[88px]  backdrop-blur-md text-white"></div>

              {/* Content */}
              <div className="absolute bottom-0 w-full p-8 text-white">

                <h3 className="text-[29px] font-semibold leading-tight">
                  {card.title}
                </h3>

                <p className="text-white/80 mt-3 text-sm">
                  {card.description}
                </p>

                {/* Button */}
                <button className="mt-6 flex items-center justify-between w-full bg-[#f2f2f2] text-black px-6 py-1 rounded-full shadow-md border-b-4 border-red-500 hover:scale-[1.02] hover:bg-[#CC0000] hover:border-white transition">

                  <span className="text-sm font-medium">
                    {card.button}
                  </span>

                  <span className="text-lg">→</span>

                </button>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}