import FoodSection from "../../food/components/FoodHerosection";

import ScrollReveal from "../components/ScrollReveal";
import Mealsubscription from "../../food/components/Mealsubscription";



export default function Home() {
  return (
    <div className="w-full overflow-hidden">


      <ScrollReveal>
        <FoodSection />
      </ScrollReveal>

        <ScrollReveal>
        <Mealsubscription />
      </ScrollReveal>

    


    </div>
  );
}