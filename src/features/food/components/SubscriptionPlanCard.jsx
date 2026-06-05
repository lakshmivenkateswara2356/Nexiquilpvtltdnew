import { ArrowRight } from "lucide-react";
import MealImg from "../../../Assets/Foodsectionimage/subscriptionplan.png";
import Bannerpromo from "../../food/components/Promobanner";
import Footer from "../../food/components/Footerapn";

export default function SubscriptionPlanCard() {
  return (
    <section className="w-full py-10 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        {/* Heading */}
        <div className="text-center mb-8 lg:mb-9">
          <h2
            className="
              text-[22px]
              md:text-[25px]
              lg:text-[25px]
              leading-tight
              font-bold
              text-[#111]
            "
          >
            Get{" "}
            <span className="text-[#F5A93D]">
              Your Favorite Meal
            </span>{" "}
            Twice A
            <br />
            Week With Our Fitness Meal Box
          </h2>
        </div>

        {/* Card */}
        <div
          className="
            relative
            bg-white
            rounded-[24px]
            lg:rounded-[40px]
            overflow-hidden
            min-h-[850px]
            lg:h-[520px]
          "
        >
          {/* Desktop Golden Background */}
          <div
            className="
              hidden
              lg:block
              absolute
              right-0
              top-0
              w-[78%]
              h-[400px]
              rounded-[40px]
              bg-gradient-to-r
              from-[#F4B14B]
              to-[#B87D2D]
            "
          />

          {/* Mobile Background */}
          <div
            className="
              lg:hidden
              absolute
              inset-0
              bg-gradient-to-b
              from-[#F4B14B]
              to-[#B87D2D]
            "
          />

          {/* Mobile Layout */}
          <div className="lg:hidden relative z-20 p-6 flex flex-col items-center text-center">
            <div
              className="
                w-[260px]
                h-[260px]
                sm:w-[320px]
                sm:h-[320px]
                rounded-full
                bg-white
                shadow-[0_25px_50px_rgba(0,0,0,0.18)]
                flex
                items-center
                justify-center
                mb-8
              "
            >
              <img
                src={MealImg}
                alt="Meal"
                className="
                  w-[280px]
                  h-[280px]
                  sm:w-[340px]
                  sm:h-[340px]
                  object-contain
                "
              />
            </div>

            <h3 className="text-white text-[26px] font-bold mb-4">
              1-Month Starter Plan
            </h3>

            <ul className="text-white text-[14px] leading-7 mb-6 text-left">
              <li>• Daily meal delivery (Custom)</li>
              <li>
                • Balanced macros (Protein, Carbs,
                Fats)
              </li>
              <li>
                • 24x7 nutrition support via app
                chat
              </li>
              <li>
                • Pause, resume, or customize
                anytime
              </li>
            </ul>

            <div className="mb-6">
              <div className="text-white text-[30px] font-bold">
                ₹4,999
                <span className="text-[18px]">
                  {" "}
                  / month
                </span>
              </div>

              <p className="text-white/90 italic text-sm mt-2">
                (Perfect for New Users)
              </p>
            </div>

            <button
              className="
                w-full
                h-[54px]
                rounded-full
                bg-[#F6C06A]
                hover:bg-[#f4b758]
                transition-all
                flex
                items-center
                justify-center
                gap-4
                text-white
                font-semibold
                text-[15px]
              "
            >
              Swipe to subscribe

              <div
                className="
                  w-9
                  h-9
                  rounded-full
                  bg-white/20
                  flex
                  items-center
                  justify-center
                "
              >
                <ArrowRight size={18} />
              </div>
            </button>
          </div>

          {/* Desktop Layout */}
          <div className="hidden lg:block">
            {/* Plate Image */}
            <div
              className="
                absolute
                left-12
                top-[200px]
                -translate-y-1/2
                z-20
              "
            >
              <div
                className="
                  w-[420px]
                  h-[420px]
                  rounded-full
                  bg-white
                  shadow-[0_25px_50px_rgba(0,0,0,0.18)]
                  flex
                  items-center
                  justify-center
                "
              >
                <img
                  src={MealImg}
                  alt="Meal"
                  className="
                    w-[440px]
                    h-[440px]
                    object-contain
                  "
                />
              </div>
            </div>

            {/* Content */}
            <div
              className="
                absolute
                right-[-160px]
                top-0
                h-[400px]
                w-[65%]
                z-30
                flex
                items-center
              "
            >
              <div className="max-w-[520px]">
                <h3
                  className="
                    text-white
                    text-[25px]
                    font-bold
                    mb-4
                  "
                >
                  1-Month Starter Plan
                </h3>

                <ul
                  className="
                    text-white
                    text-[14px]
                    leading-[28px]
                    mb-6
                  "
                >
                  <li>
                    • Daily meal delivery (Custom)
                  </li>

                  <li>
                    • Balanced macros (Protein,
                    Carbs, Fats)
                  </li>

                  <li>
                    • 24x7 nutrition support via app
                    chat
                  </li>

                  <li>
                    • Pause, resume, or customize
                    anytime
                  </li>
                </ul>

                <div className="mb-7">
                  <div
                    className="
                      text-white
                      text-[26px]
                      font-bold
                    "
                  >
                    ₹4,999
                    <span className="text-[24px]">
                      {" "}
                      / month
                    </span>
                  </div>

                  <p
                    className="
                      text-white/90
                      italic
                      text-[14px]
                      mt-2
                    "
                  >
                    (Perfect for New Users)
                  </p>
                </div>

                <button
                  className="
                    h-[45px]
                    px-10
                    rounded-full
                    bg-[#F6C06A]
                    hover:bg-[#f4b758]
                    transition-all
                    flex
                    items-center
                    gap-4
                    text-white
                    font-semibold
                    text-[20px]
                  "
                >
                  Swipe to subscribe

                  <div
                    className="
                      w-10
                      h-10
                      rounded-full
                      bg-white/20
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <ArrowRight size={18} />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Bannerpromo />
      <Footer />
    </section>
  );
}