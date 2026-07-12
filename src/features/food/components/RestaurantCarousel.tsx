import RestaurantSection from "./RestaurantSection";

import {
  nearYouRestaurants,
  topPickupRestaurants,
} from "../../../core/api/mockdata";

export default function RestaurantHome() {
  return (
    <div className="px-8 bg-[white] text-[12px]">
      <RestaurantSection
        title="Restaurants Near You To Deliver Pizza"
        restaurants={nearYouRestaurants}
      />

      <RestaurantSection
        title="Top Pickups"
        restaurants={topPickupRestaurants}
      />
    </div>
  );
}