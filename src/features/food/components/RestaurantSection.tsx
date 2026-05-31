import RestaurantCard from "./Restaurent";

interface Restaurant {
  id: number;
  name: string;
  image: string;
  rating: number;
  location: string;
  deliveryTime: string;
}

interface Props {
  title: string;
  restaurants: Restaurant[];
}

export default function RestaurantSection({
  title,
  restaurants,
}: Props) {
  return (
    <section className="mb-14">
      <h2 className="text-[24px] font-bold text-[#3F3F46] mb-8">
        {title}
      </h2>

      <div className="flex gap-8 overflow-x-auto scrollbar-hide pb-4">
        {restaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
          />
        ))}
      </div>
    </section>
  );
}