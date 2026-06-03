import burger from "../../../Assets/Foodsectionimage/burgering.png";

export default function PromoBanner() {
  return (
    <div className="
      relative
      h-[500px]
      rounded-[30px]
      overflow-hidden
      mt-16
    ">
      <img
        src={burger}
        className="
          w-full
          h-full
          object-cover
        "
      />

      <div className="
        absolute
        left-10
        bottom-10
        w-[520px]
        p-8
        rounded-[28px]
        backdrop-blur-xl
         bg-gradient-to-b
          from-[#8B0000]/60
          to-[black]/50
      
      ">
        <h2 className="
          text-white
          text-[52px]
          font-bold
          leading-tight
        ">
          Craving
          <br />
          Something Now?
        </h2>

        <p className="
          text-white
          mt-4
        ">
          Skip the wait — discover nearby
          kitchens and get your meal delivered
          fresh.
        </p>

        <button className="
          mt-8
          bg-white
          px-8
          py-4
          rounded-full
        ">
          Start Your Order →
        </button>
      </div>
    </div>
  );
}