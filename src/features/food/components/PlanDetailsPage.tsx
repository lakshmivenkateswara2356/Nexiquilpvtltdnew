import {
  ArrowLeft,
  Check,
  Plus,
} from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";




export default function PlanDetailsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  

  const plan = location.state?.plan;

  if (!plan) {
    return (
      <div className="p-10">
        Plan not found
      </div>
    );
  }

  const features = [
    "Daily Meal Delivery",
    "Balanced Macros (Protein, Carbs, Fats)",
    "24x7 Nutrition Support Via App Chat",
    "Pause, Resume, Or Customise Anytime",
  ];

  const steps = [
    {
      title: "Set Your Preferences",
      desc: "Tell us about your dietary preferences, calorie goals, and allergies.",
    },
    {
      title: "Choose Our Meals",
      desc: "Select meals that fit your nutrition plan.",
    },
    {
      title: "Receive Fresh Ingredients",
      desc: "Fresh ingredients delivered daily.",
    },
    {
      title: "Cook And Track",
      desc: "Track meals and progress from your dashboard.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* Breadcrumb */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 text-sm mb-8"
        >
          <ArrowLeft size={16} />
          Home / Plans
        </button>

        {/* Top Section */}
        <div className="grid lg:grid-cols-2 gap-10">

          {/* Image */}
          <div>
            <img
              src={plan.image}
              alt={plan.title}
              className="w-full h-[320px] object-cover rounded-[30px]"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center">

            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs w-fit mb-5">
              ⭐ 4.8 Rating
            </div>

            <h1 className="text-[23px] font-bold text-[#222] mb-2">
              {plan.title}
            </h1>

            <p className="text-gray-500 text-[14px] italic mb-2">
              Perfect for new users
            </p>

            <p className="text-gray-600 leading-7 mb-2 text-[14px]">
              Fully Customisable Meal Plan With Fresh,
              Healthy Meals Delivered To Your Door Each Week.
            </p>

            <div className="flex items-center justify-between mb-8">

              <div>
                <p className="font-semibold text-[15px]">
                  Ordering For More People?
                </p>

                <p className="text-gray-500 text-[13px]">
                  Add Up To 5 Members To This Plan
                </p>
              </div>

              <button className="flex text-[14px] items-center gap-2 text-[#E49E43] font-medium">
                <Plus size={18} />
                Add Members
              </button>
            </div>

            <button
              className="h-12 bg-[#E49E43] text-[14px] hover:bg-[#d88e2d] rounded-xl text-white font-semibold"
            >
              Start Weekly Plan
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t my-7"></div>

        {/* What's Included */}
        <section>
          <h2 className="text-[18px] font-bold mb-2">
            What's Included
          </h2>

          <div className="grid md:grid-cols-2 text-[14px] lg:grid-cols-3 gap-3">
            {features.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3"
              >
                <Check
                  className="text-[#E49E43]"
                  size={18}
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="border-t my-4"></div>

        {/* How It Works */}
        <section>
          <h2 className="text-[18px] font-bold mb-2">
            What's Included
          </h2>

          <div className="space-y-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex gap-5"
              >
                <div className="w-8 h-8 rounded-full border border-red-400 flex items-center justify-center text-red-500 text-sm">
                  {index + 1}
                </div>

                <div>
                  <h3 className="font-semibold text-[15px] mb-1">
                    {step.title}
                  </h3>

                  <p className="text-gray-500 text-[14px]">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="border-t my-4"></div>

        {/* Flexibility */}
        <section>
          <h2 className="text-[18px] font-bold mb-2">
            Complete Flexibility
          </h2>

          <div className="bg-[#F5EFE7] rounded-2xl p-8">
            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <p className="mb-3 text-[14px]">
                  ✔ Saves time - no cooking or ordering daily
                </p>

                <p className="mb-3 text-[14px]">
                  ✔ Balanced nutrition curated by chefs
                </p>
              </div>

              <div>
                <p className="mb-4 text-[14px]">
                  ✔ Flexible customisation for each meal
                </p>

                <p className="text-[14px]">
                  ✔ Pause, resume, or customise anytime
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="flex justify-center mt-14">
         <button
  onClick={() =>
    navigate(
      `/subscription-plan/${plan.id}/personalize`
    )
  }
  className="bg-[#F4A949] hover:bg-[#e59d3a] text-[14px] text-white px-12 py-4 rounded-xl font-semibold"
>
  Continue To Personalization
</button>
        </div>

      </div>
    </div>
  );
}