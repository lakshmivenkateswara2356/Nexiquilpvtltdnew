import { useState } from "react";
import SubscriptionSection from "../components/SubscriptionSection";
import InstantOrderSection from "../components/InstantOrderSection";

type TabType = "subscription" | "instant";

export default function ExploreSection() {
  const [activeTab, setActiveTab] =
    useState<TabType>("subscription");

  return (
    <section className="w-full bg-[#F5F5F5]">

      {/* Header */}
      <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-10">
        <div className="flex flex-col lg:flex-row justify-between  items-start gap-8">

          <div className="flex items-start gap-4">
            <div className="relative">
              <div className="w-[2px] h-[70px] bg-red-500"></div>
              <div className="w-[6px] h-[6px] bg-red-500 rounded-full absolute -top-2 left-[-2px]"></div>
            </div>

            <h2 className="text-[34px] lg:text-[44px] font-semibold leading-[1.15]">
              Choose How You <br />
              Want To Eat Today
            </h2>
          </div>

          <p className="text-[14px] leading-[1.7] text-[#6B6B6B] max-w-[420px]">
            CALOR'YE HIVE is a unified lifestyle platform combining
            <span className="text-red-500 font-medium">
              {" "}NUTRITION, STYLE, and EXPERIENCES.
            </span>
          </p>
        </div>

        {/* Tabs */}
       <div className="mt-8 flex justify-center">
  <div className="flex gap-3 bg-[#EDEDED] p-1 rounded-full w-fit">
    <button
      onClick={() => setActiveTab("subscription")}
      className={`px-6 py-2 rounded-full text-[14px] font-medium transition-all ${
        activeTab === "subscription"
          ? "bg-[#E10600] text-white shadow"
          : "text-[#444]"
      }`}
    >
      Personalized Meal Subscriptions
    </button>

    <button
      onClick={() => setActiveTab("instant")}
      className={`px-6 py-2 rounded-full text-[14px] font-medium transition-all ${
        activeTab === "instant"
          ? "bg-[#E10600] text-white shadow"
          : "text-[#444]"
      }`}
    >
      Order Instantly from Local Kitchens
    </button>
  </div>
</div>
      </div>

      {/* Dynamic Content */}
      {activeTab === "subscription" ? (
        <SubscriptionSection />
      ) : (
        <InstantOrderSection />
      )}
    </section>
  );
}