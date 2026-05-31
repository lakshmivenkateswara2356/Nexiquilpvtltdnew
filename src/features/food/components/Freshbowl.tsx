"use client";

import Freshfood from "../../../Assets/Foodsectionimage/foodfreh.png";

type HeroContent = {
  title: string;
  description: string;
  buttonText: string;
  image: string;
};

const heroData: HeroContent = {
  title: "Fresh Bowls For\nThe New Season",
  description:
    "Subscribe once — enjoy chef-crafted, calorie-perfect meals from Calory'e Kitchen every day.",
  buttonText: 'Order The New Drop',
  image:
    Freshfood,
};

export default function FreshBowlsHero() {
  return (
    <section className="w-full bg-[#f6efe7]">
      <div className="relative w-full  h-[700px] overflow-hidden rounded-none">
        {/* BACKGROUND IMAGE */}
        <img
          src={heroData.image}
          alt="Fresh Bowl"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/20" />

        {/* LEFT GLASS CARD */}
        <div className="absolute left-5 top-1/2 -translate-y-1/2 w-[92%] sm:w-[520px]">
          <div
  className="
    rounded-[28px]
    bg-gradient-to-b
    from-[#bb842e]/70
    
    to-black/55
    backdrop-blur-[12px]
    border border-white/10
    shadow-[0_15px_40px_rgba(0,0,0,0.25)]
    p-8 md:p-10
  "
>
            {/* TITLE */}
            <h1 className="text-white font-regular leading-[1.05]  text-[32px] md:text-[44px] whitespace-pre-line">
              {heroData.title}
            </h1>

            {/* DESCRIPTION */}
            <p className="mt-6 text-white text-[15px] leading-[1.6] max-w-[380px] font-medium">
              {heroData.description}
            </p>

            {/* BUTTON */}
            <button
              className="
                mt-6
                bg-white
                text-[#222]
                rounded-[20px]
                h-[54px]
                px-7
                flex
                items-center
                justify-between
                gap-10
                min-w-[270px]
                shadow-lg
                hover:scale-[1.02]
                transition-all
                duration-300
              "
            >
              <span className="text-[13px] font-medium">
                {heroData.buttonText}
              </span>

              <div className="w-9 h-9 rounded-full bg-transparent flex items-center justify-center">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M5 12H19"
                    stroke="#111"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />

                  <path
                    d="M13 6L19 12L13 18"
                    stroke="#111"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}