import FoodSection from "../../food/components/FoodHerosection";

import ScrollReveal from "../components/ScrollReveal";
import Mealsubscription from "../../food/components/Mealsubscription";
// import Sasonfresh from "../../food/components/Seasonfresh";
// import Freshbowls from "../../food/components/Freshbowl";
import Footer from "../../food/components/Footerapn";



export default function Home() {
  return (
    <div className="w-full overflow-hidden">


      <ScrollReveal>
        <FoodSection />
      </ScrollReveal>

        <ScrollReveal>
        <Mealsubscription />
      </ScrollReveal>


      <Footer />
    </div>
  );
}