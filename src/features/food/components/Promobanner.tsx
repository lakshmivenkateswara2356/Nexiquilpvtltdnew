import burger from "../../../Assets/Foodsectionimage/burgering.png";

export default function PromoBanner() {
  return (
    <div
      className="
        relative
        h-[380px]
        md:h-[450px]
        lg:h-[500px]
        rounded-[20px]
        lg:rounded-[30px]
        overflow-hidden
        mt-1
      "
    >
      {/* Background Image */}
      <img
        src={burger}
        alt="Promo Banner"
        className="
          w-full
          h-full
          object-cover
        "
      />

      {/* Overlay Card */}
      <div
        className="
          absolute
          left-4
          right-4
          bottom-4

          md:left-8
          md:right-auto
          md:bottom-8

          lg:left-10
          lg:bottom-10

          w-auto
          md:w-[420px]
          lg:w-[520px]

          p-5
          md:p-6
          lg:p-8

          rounded-[20px]
          lg:rounded-[28px]

          backdrop-blur-xl
          bg-gradient-to-b
          from-[#8B0000]/60
          to-black/50
        "
      >
        <h2
          className="
            text-white
            font-bold
            leading-tight

            text-[28px]
            sm:text-[34px]
            md:text-[42px]
            lg:text-[52px]
          "
        >
          Craving
          <br />
          Something Now?
        </h2>

        <p
          className="
            text-white
            mt-3
            md:mt-4

            text-[13px]
            sm:text-[14px]
            md:text-[15px]
            lg:text-[16px]

            leading-relaxed
          "
        >
          Skip the wait — discover nearby
          kitchens and get your meal delivered
          fresh.
        </p>

        <button
          className="
            mt-5
            md:mt-6
            lg:mt-8

            bg-white
            text-black
            font-medium

            px-5
            py-3

            md:px-7
            md:py-3.5

            lg:px-8
            lg:py-4

            rounded-full

            text-[13px]
            md:text-[14px]
            lg:text-[15px]

            hover:scale-105
            transition-all
            duration-300
          "
        >
          Start Your Order →
        </button>
      </div>
    </div>
  );
}