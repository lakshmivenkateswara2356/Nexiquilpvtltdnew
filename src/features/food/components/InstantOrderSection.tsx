// import KitchenImg from "../../../Assets/Foodsectionimage/foodfreh.png";
import Herobanner from "./Herobanner";
import PromoBanner from "./Promobanner";
import Searchfilter from "./Searchfilter";
import CategoryTabs from "./Catoggeries";
import Restaurent from "./RestaurantCarousel"
// import SubscriptionSection from "./SubscriptionSection";

export default function InstantOrderSection() {
  return (
    <div className="relative w-full  overflow-hidden">

<Herobanner />
      <Searchfilter />
      <CategoryTabs />
        <Restaurent />
      <PromoBanner />
    </div>
  );
}