import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import glossybag from "../../../Assets/Foodsectionimage/glossycomp.png";
import Platesub from "../../../Assets/Foodsectionimage/subscriptionplan.png";
import Seasonfres from "../components/Seasonfresh";
import Freshbowl from "../components/Freshbowl";
import { useNavigate } from "react-router-dom";

import Cardimg1 from "../../../Assets/Foodsectionimage/chicken.png";
// ================= TYPES =================
type Plan = {
  id: string;
  title: string;
  price: number;
  description: string[];
  image: string;
  tag?: string;
};

// ================= MOCK API =================
const fetchPlans = async (): Promise<Plan[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: "1",
          title: "1-Month Starter Plan",
          price: 4999,
          image: Platesub,
          description: [
            "Daily meal delivery (Custom)",
            "Balanced macros (Protein, Carbs, Fats)",
            "24x7 nutrition support via app chat",
            "Pause, resume, or customize anytime",
          ],
          tag: "Perfect for New Users",
        },

        {
          id: "2",
          title: "3-Month Premium Plan",
          price: 13997,
          image: Platesub,
          description: [
            "Daily meal delivery (Custom)",
            "Balanced macros (Protein, Carbs, Fats)",
            "24x7 nutrition support via app chat",
            "Pause, resume, or customize anytime",
          ],
          tag: "Perfect for New Users",
        },
        {
          id: "3",
          title: "1-Month Starter Plan",
          price: 4999,
          image: Platesub,
          description: [
            "Daily meal delivery (Custom)",
            "Balanced macros (Protein, Carbs, Fats)",
            "24x7 nutrition support via app chat",
            "Pause, resume, or customize anytime",
          ],
          tag: "Perfect for New Users",
        },
         
      ]);
    }, 400);
  });
};

const Section = () => {
   const navigate = useNavigate();
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);

  const handleSubscribe = (plan: Plan) => {
  navigate(`/subscription-plan/${plan.id}`, {
    state: {
      plan,
    },
  });
};

  useEffect(() => {
    fetchPlans().then((data) => {
      setPlans(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="w-full bg-[white]  text-[#2B2B2B]">
      {/* ================= HEADER ================= */}
      <div className="max-w-[1200px] mx-auto px-6 pt-0 pb-1">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8">
          {/* LEFT */}
         

          {/* RIGHT */}
         
        </div>

        {/* BUTTONS */}
        
      </div>

      {/* ================= HERO ================= */}
      <div className="relative w-full h-full lg:h-full overflow-hidden">
        <img
          src={glossybag}
          className="w-full h-full object-cover"
        />

        {/* GLASS CARD */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[100%] max-w-[1100px]">
          <div className="backdrop-blur-md bg-gradient-to-r from-[#E3A64B]/80 to-[#2F4F3E]/80 rounded-[22px] px-6 lg:px-10 py-6 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 shadow-xl">
            <div>
              <h2 className="text-white text-[22px] lg:text-[28px] font-semibold leading-tight">
                Healthy Meals <br /> Delivered Daily
              </h2>
            </div>

            <div className="hidden lg:block w-[1px] h-[40px] bg-white/40"></div>

            <p className="text-white text-[14px] max-w-[420px] leading-[1.6]">
              Subscribe once — enjoy chef-crafted, calorie-perfect meals from Calor'ye Kitchen every day.
            </p>
          </div>
        </div>
      </div>

      {/* ================= SUBSCRIPTION ================= */}
      <div className="max-w-[1200px] mx-auto px-0 py-20">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-14">
          <div className="flex items-start gap-4">
            <div className="relative">
              <div className="w-[2px] h-[70px] bg-red-500"></div>
              <div className="w-[6px] h-[6px] bg-red-500 rounded-full absolute -top-2 left-[-2px]"></div>
            </div>
            <h2 className="text-[34px] lg:text-[44px] font-semibold leading-[1.15]">
              Choose Your <br /> Subscription Plan
            </h2>
          </div>

          <p className="text-[14px] leading-[1.7] text-[#6B6B6B] max-w-[420px]">
            CALOR'YE HIVE is a unified lifestyle platform combining
            <span className="text-red-500 font-medium">
              {" "}NUTRITION, STYLE, and EXPERIENCES.
            </span>
          </p>
        </div>

        {/* CARD */}
        {loading ? (
          <p>Loading...</p>
        ) : (
          plans.map((plan) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
className="
relative
bg-gradient-to-r
from-[#F4A64A]
to-[#B8792F]
rounded-[30px]
overflow-hidden
flex
flex-col
lg:flex-row
items-center
mt-10
lg:mt-[85px]
mx-4
lg:mx-0
"            >
              {/* LEFT CURVE IMAGE */}
             <div
  className="
  relative
  w-full
  lg:w-[45%]
  flex
  justify-center
  items-center
  py-8
  lg:py-0
"
>
                <div className="absolute left-0 bg-[white] top-0 bottom-0 w-[60%] bg-[#F5F5F5] rounded-r-[100px]"></div>

                <div
  className="
  relative
  w-[240px]
  h-[240px]
  sm:w-[300px]
  sm:h-[300px]
  lg:w-[420px]
  lg:h-[420px]
  bg-white
  rounded-full
  flex
  items-center
  justify-center
  shadow-[0_20px_60px_rgba(0,0,0,0.2)]
"
>
                  <img
                    src={plan.image}
                    className="
w-[280px]
h-[280px]
sm:w-[360px]
sm:h-[360px]
lg:w-[460px]
lg:h-[460px]
rounded-full
object-cover
"
                  />
                </div>
              </div>

              {/* RIGHT CONTENT */}
              <div className="w-full lg:w-[55%] px-6 lg:px-10 py-0 text-white">
                <h3 className="text-[24px] lg:text-[30px] font-semibold mb-5">
                  {plan.title}
                </h3>

                <ul className="text-[14px] space-y-2 mb-6">
                  {plan.description.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>

                <div className="mb-6">
                  <p className="text-[30px] font-bold">₹{plan.price} / month</p>
                  <p className="text-[13px] opacity-80 italic">({plan.tag})</p>
                </div>

               <button
  onClick={() => handleSubscribe(plan)}
  className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-6 py-3 rounded-full text-[14px] flex items-center gap-2 hover:bg-white/30 transition"
>
  Swipe to Subscribe →
</button>
              </div>
            </motion.div>
          ))
        )}
      </div>
       <Seasonfres/>
       <Freshbowl/>
    </div>
  );
};

export default Section;

// ================= UPDATED EXPLORE SECTION =================
export function SubscriptionSection() {

  type ExploreCard = {
    id: number;
    title: string;
    description: string;
    image: string;
    button: string;
  };

  const fetchExploreCards = async (): Promise<ExploreCard[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 1,
            title: "Healthy Meals Delivered Daily",
            description:
              "Subscribe once — enjoy chef-crafted, calorie-perfect meals from Calor'ye Kitchen every day.",
            image: Cardimg1,
            button: "Personalized Meal Subscriptions",
          },
        ]);
      }, 300);
    });
  };

  const [cards, setCards] = React.useState<ExploreCard[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetchExploreCards().then((data) => {
      setCards(data);
      setLoading(false);
    });
  }, []);

  const handlePrimaryClick = () => {
    console.log("Go to subscriptions");
  };

  const handleSecondaryClick = () => {
    console.log("Go to instant order");
  };

  return (
    <section className="w-full bg-[#F5F5F5]">

      <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-10">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8">

          <div className="flex items-start gap-4">
            <div className="relative">
              <div className="w-[2px] h-[70px] bg-red-500"></div>
              <div className="w-[6px] h-[6px] bg-red-500 rounded-full absolute -top-2 left-[-2px]"></div>
            </div>

            <h2 className="text-[34px] lg:text-[44px] font-semibold leading-[1.15]">
              Choose How You <br /> Want To Eat Today
            </h2>
          </div>

          <div className="flex items-center gap-6 max-w-[520px]">
            <div className="hidden lg:block w-[1px] h-[40px] bg-gray-300"></div>
            <p className="text-[14px] leading-[1.7] text-[#6B6B6B]">
              CALOR'YE HIVE is a unified lifestyle platform combining
              <span className="text-red-500 font-medium"> NUTRITION, STYLE, and EXPERIENCES.</span>
            </p>
          </div>
        </div>

        <div className="mt-8 flex gap-3 bg-[#EDEDED] p-1 rounded-full w-fit">
          <button onClick={handlePrimaryClick} className="bg-[#E10600] text-white px-6 py-2 rounded-full text-[14px] font-medium shadow">
            Personalized Meal Subscriptions
          </button>
          <button onClick={handleSecondaryClick} className="text-[#444] px-6 py-2 rounded-full text-[14px] font-medium">
            Order Instantly from Local Kitchens
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-center py-20">Loading...</p>
      ) : (
        cards.map((card) => (
          <div key={card.id} className="relative w-full h-[380px] lg:h-[520px] overflow-hidden">
            <img src={card.image} className="w-full h-full object-cover" />

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[92%] max-w-[1100px]">
              <div className="flex items-center justify-between gap-6 px-8 py-6 rounded-[22px] backdrop-blur-md bg-gradient-to-r from-[#D89A3C]/85 to-[#1F3A2E]/80 shadow-xl">

                <h3 className="text-white text-[24px] lg:text-[30px] font-semibold leading-tight">
                  Healthy Meals <br /> Delivered Daily
                </h3>

                <div className="hidden lg:block w-[1px] h-[45px] bg-white/40"></div>

                <p className="text-white text-[14px] max-w-[420px] leading-[1.6]">
                  {card.description}
                </p>

              </div>
            </div>
            
          </div>
        ))
      )}

     

    </section>
  );
}

