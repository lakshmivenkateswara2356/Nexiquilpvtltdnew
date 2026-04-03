import FoodSection from "../../appointments/components/Appointmentherose";

import ScrollReveal from "../components/ScrollReveal";
import Mealsubscription from "../../appointments/components/Exploreevents";
import Chillcom from "../../appointments/components/Chillc";
import Footer from "../../appointments/components/Footerapn";




export default function Home() {
  return (
    <div className="w-full overflow-hidden">


      <ScrollReveal>
        <FoodSection/>
      </ScrollReveal>

        <ScrollReveal>
        <Mealsubscription/>
      </ScrollReveal>

      <ScrollReveal>
        <Chillcom/>
      </ScrollReveal>
       
       <Footer/>

    


    </div>
  );
}