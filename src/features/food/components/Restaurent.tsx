import { ArrowRight, MapPin, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Restaurant {
  id: number;
  name: string;
  image: string;
  rating: number;
  location: string;
  deliveryTime: string;
}

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export default function RestaurantCard({
  restaurant,
}: RestaurantCardProps) {
  const navigate = useNavigate();

  const handleViewMenu = () => {
    navigate(`/restaurant/${restaurant.id}`);
  };

  return (
    <div
      onClick={handleViewMenu}
      className="
       
        w-[285px]
        h-[300px]
        rounded-[28px]
        overflow-hidden
        relative
        shadow-[0_10px_30px_rgba(0,0,0,0.18)]
        cursor-pointer
        group
      "
    >
      {/* Restaurant Image */}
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

      {/* Glass Card */}
      <div className="absolute inset-x-0 bottom-0 p-4">
        <div
          className="
            rounded-[24px]
            p-5
            backdrop-blur-xl
            bg-black/30
            border border-white/15
          "
        >
          {/* Name + Rating */}
          <div className="flex items-center justify-between">
            <h3 className="text-white text-[20px] font-bold truncate">
              {restaurant.name}
            </h3>

            <div className="flex items-center gap-1">
              <Star
                size={16}
                fill="#FDBA4A"
                stroke="#FDBA4A"
              />

              <span className="text-white text-[13px]">
                {restaurant.rating}
              </span>
            </div>
          </div>

          {/* Location + Time */}
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1">
              <MapPin
                size={14}
                fill="red"
                color="red"
              />

              <span className="text-white text-[12px]">
                {restaurant.location}
              </span>
            </div>

            <span className="text-white text-[12px]">
              {restaurant.deliveryTime}
            </span>
          </div>

          {/* CTA */}
          <button
            type="button"
            className="
              mt-4
              w-full
              h-[46px]
              rounded-full
              bg-white
              flex
              items-center
              justify-between
              px-6
              text-[14px]
              font-medium
              transition-all
              duration-300
              hover:scale-[1.02]
            "
          >
            <span>View Menu</span>

            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}