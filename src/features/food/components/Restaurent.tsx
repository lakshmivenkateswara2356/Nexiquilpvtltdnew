import {
  ArrowRight,
  MapPin,
  Star,
} from "lucide-react";

interface Restaurant {
  id: number;
  name: string;
  image: string;
  rating: number;
  location: string;
  deliveryTime: string;
}

export default function RestaurantCard({
  restaurant,
}: {
  restaurant: Restaurant;
}) {
  return (
    <div
      className="
        min-w-[210px]
         w-[285px]
        h-[300px]
        rounded-[28px]
        overflow-hidden
        relative
        shadow-[0_10px_30px_rgba(0,0,0,0.18)]
        group
      "
    >
      {/* Food Image */}
      <img
        src={restaurant.image}
        alt={restaurant.name}
        className="
          w-full
          h-full
          object-cover
          transition-transform
          duration-500
          group-hover:scale-105
        "
      />

      {/* Bottom Glass Card */}
      <div
        className="
          absolute
          left-0
          right-0
          bottom-0
          
        "
      >
        <div
          className="
            rounded-[24px]
            p-5

            backdrop-blur-xl
            bg-black/25
            border
            border-white/15
          "
        >
          {/* Name + Rating */}
          <div className="flex items-center justify-between">
            <h3 className="text-white text-[10px] font-bold">
              {restaurant.name}
            </h3>

            <div className="flex items-center gap-1">
              <Star
                size={18}
                fill="#FDBA4A"
                stroke="#FDBA4A"
              />
              <span className="text-white text-[11px]">
                {restaurant.rating}
              </span>
            </div>
          </div>

          {/* Location + Time */}
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-2">
              <MapPin
                size={16}
                fill="red"
                color="red"
              />

              <span className="text-white text-[11px]">
                {restaurant.location}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-px h-5 bg-white/40" />

              <span className="text-white text-[11px]">
                {restaurant.deliveryTime}
              </span>
            </div>
          </div>

          {/* Button */}
          <button
            className="
              mt-5
              w-full
              h-[44px]
              rounded-full
              bg-white
              flex
              items-center
              justify-between
              px-7
              text-[14px]
              font-medium
              text-black
              transition-all
              hover:scale-[1.02]
            "
          >
            View Menu

            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}