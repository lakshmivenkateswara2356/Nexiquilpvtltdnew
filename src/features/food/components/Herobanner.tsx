import heroImage from "../../../Assets/Foodsectionimage/herobaner.png";

export default function HeroBanner() {
  return (
    <div className="relative h-[520px] overflow-hidden">

      <img
        src={heroImage}
        className="w-full h-full object-cover"
      />

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[92%]">

        <div className="
          backdrop-blur-xl
          bg-gradient-to-r
          from-[#8B0000]/50
          to-[black]/50
          h-[140px]
          rounded-[32px]
          p-8
          flex
          items-center
          justify-around
        ">
          <h2 className="
            text-white
            text-[30px]
            font-bold
            leading-[1.1]
          ">
            Healthy Meals
            <br />
            Delivered Daily
          </h2>

          <div className="w-[1px] h-[80px] bg-white/30" />

          <p className="
            text-white
            text-[17px]
            max-w-[650px]
          ">
            Subscribe once — enjoy chef-crafted,
            calorie-perfect meals from Calor'ye
            Kitchen every day.
          </p>

        </div>

      </div>
    </div>
  );
}