import { Service } from "../services/service";
import { Star, MapPin, HomeIcon, Heart, ArrowRight } from "lucide-react";
import { useState } from "react";

interface Props {
  data?: Service;
  navigate?: any;
}

export default function ServiceCard({ data, navigate }: Props) {
  const [fav, setFav] = useState(false);

  if (!data) return null;

  return (
    <div
      onClick={() =>
        navigate && navigate(`/Business`, { state: { card: data } })
      }
      className="
        group relative w-full h-[300px] rounded-[22px] overflow-hidden cursor-pointer
        transition-all duration-500 ease-out
        hover:shadow-[0_0_20px_rgba(59,130,246,0.9),0_0_50px_rgba(59,130,246,0.7),0_0_100px_rgba(59,130,246,0.5)]
      "
    >
      {/* IMAGE */}
      <img
        src={`${data.image}?w=600&q=80`}
        alt={data.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* CATEGORY */}
      <div className="absolute top-3 left-3 z-20">
        <span className="text-[10px] tracking-widest uppercase bg-white/40 border border-white backdrop-blur-md px-3 py-[3px] rounded-full text-white/90">
          {data.category}
        </span>
      </div>

      {/* ❤️ FAVORITE ICON */}
      <div className="absolute top-3 right-3 z-20">
        <button
          onClick={(e) => {
            e.stopPropagation(); // prevent navigation
            setFav(!fav);
          }}
          className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-md transition"
        >
          <Heart
            size={16}
            className={`transition ${
              fav ? "fill-red-500 text-red-500" : "text-gray-600"
            }`}
          />
        </button>
      </div>

      {/* CONTENT */}
      <div className="relative z-10 h-full rounded-t-[50px] flex flex-col justify-end text-white">

        {/* GLASS STRIP */}
        <div className=" rounded-t-[50px]
          absolute bottom-0 left-0 w-full h-[146px]
          backdrop-blur-[10px] 
          border-t border-white/0 rounded-t-[20px]
        " />

        {/* PROFILE */}
        <div className="absolute bottom-[129px] left-4 z-20">
          <img
            src={`https://randomuser.me/api/portraits/women/${data.id + 10}.jpg`}
            className="w-[50px] h-[50px] rounded-full border-2 border-white shadow-md"
          />
        </div>

        {/* TEXT */}
        <div className="relative px-4 pb-0">

          <div className="flex justify-between items-center">

            <h2 className="text-[18px] w-[200px] font-semibold line-clamp-1">
              {data.title}
            </h2>

            <div className="flex items-center gap-1 px-2 py-[2px] bg-white rounded-md text-[10px] text-black font-bold shadow">
              <div>⭐</div> {data.rating}
            </div>
          </div>


          <div className="flex flex-row">
                                <div className="hidden md:block w-[1px] h-[19px] mr-1 -mt-1 bg-gray-400" />

         
          <p className="text-[10px] text-white">
          
            {data.name}
          </p>
           </div>

          <div className="flex justify-between items-center text-[10px] text-white">
            <div className="flex items-center gap-1 ">
              <MapPin size={12} className="text-[#7C0002]" />
              {data.location}
            </div>

            <span className="bg-white flex items-center text-black px-2 py-[0px] gap-1 rounded-full text-[10px]">
              <HomeIcon size={10} />
              {data.tag || "Home-visit"}
            </span>
          </div>

          <div className="flex justify-between pb-[15px] items-end mt-1">
            <div>
              <p className="text-[9px] text-white">
                Price starts from
              </p>
              <p className="text-[26px] font-bold">
                ₹{data.price}
              </p>
            </div>

            <div className="
              w-8 h-8 rounded-full border border-white/40
              flex items-center justify-center
              group-hover:bg-white group-hover:text-black
              transition
            ">
              <ArrowRight size={12} />
            </div>
          </div>

        </div>
      </div>

      {/* BLUE GLOW */}
      <div className="
        absolute inset-0 opacity-0 group-hover:opacity-100 transition
        bg-[radial-gradient(circle_at_50%_20%,rgba(59,130,246,0.25),transparent_70%)]
      " />
    </div>
  );
}