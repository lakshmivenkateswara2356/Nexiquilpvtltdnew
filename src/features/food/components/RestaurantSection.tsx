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
  restaurants?: Restaurant[];
}

export default function RestaurantSection({
  title,
  restaurants,
}: Props) {
  return (
    <section className="mb-14">
      <h2
        className="
          text-[20px]
          md:text-[24px]
          font-bold
          text-[#3F3F46]
          mb-6
          md:mb-8
        "
      >
        {title}
      </h2>

      <div
        className="
          flex
          gap-4
          md:gap-8
          overflow-x-auto
          scrollbar-hide
          pb-4
          snap-x
          snap-mandatory
        "
      >
        {restaurants?.map((restaurant) => (
          <div
            key={restaurant.id}
            className="
              w-full
              min-w-full
              md:min-w-[320px]
              lg:min-w-[350px]
              snap-center
            "
          >
            <RestaurantCard
              restaurant={restaurant}
            />
          </div>
        ))}
      </div>
    </section>
  );
}