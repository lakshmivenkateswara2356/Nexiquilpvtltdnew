import heroImage from "../../../Assets/Foodsectionimage/herobaner.png";

export default function HeroBanner() {
  return (
    <div
      className="
        relative
        h-[320px]
        sm:h-[400px]
        lg:h-[520px]
        overflow-hidden
      "
    >
      {/* Banner Image */}
      <img
        src={heroImage}
        alt="Healthy Meals Delivered Daily"
        className="w-full h-full object-cover"
      />

      {/* Glass Card */}
      <div
        className="
          absolute
          bottom-4
          md:bottom-6
          lg:bottom-8
          left-1/2
          -translate-x-1/2
          w-[94%]
          lg:w-[92%]
        "
      >
        <div
          className="
            backdrop-blur-xl
            bg-gradient-to-r
            from-[#8B0000]/50
            to-black/50
            rounded-[24px]
            lg:rounded-[32px]
            px-5
            py-5
            md:px-8
            md:py-6
            lg:p-8
            flex
            flex-col
            lg:flex-row
            items-start
            lg:items-center
            justify-between
            gap-4
            lg:gap-8
          "
        >
          {/* Left */}
          <h2
            className="
              text-white
              text-[22px]
              sm:text-[26px]
              lg:text-[30px]
              font-bold
              leading-[1.1]
            "
          >
            Healthy Meals
            <br />
            Delivered Daily
          </h2>

          {/* Divider - Desktop Only */}
          <div className="hidden lg:block w-[1px] h-[80px] bg-white/30" />

          {/* Description */}
          <p
            className="
              text-white
              text-[13px]
              sm:text-[15px]
              lg:text-[17px]
              leading-[1.6]
              max-w-[650px]
            "
          >
            Subscribe once — enjoy chef-crafted,
            calorie-perfect meals from Calor'ye
            Kitchen every day.
          </p>
        </div>
      </div>
    </div>
  );
}