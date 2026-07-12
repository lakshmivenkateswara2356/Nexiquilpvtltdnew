import { useState } from "react";
import SubscriptionSection from "../components/SubscriptionSection";
import InstantOrderSection from "../components/InstantOrderSection";

type TabType = "subscription" | "instant";

export default function ExploreSection() {
  const [activeTab, setActiveTab] =
    useState<TabType>("subscription");

  return (
    <section className="w-full bg-white">
      {/* Header */}
      <div className="max-w-[1200px] mx-auto px-5 md:px-6 pt-12 md:pt-16 pb-8 md:pb-10">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-6 lg:gap-8">
          {/* Left */}
          <div className="flex items-start gap-4">
            <div className="relative shrink-0">
              <div className="w-[2px] h-[55px] md:h-[70px] bg-red-500"></div>

              <div className="w-[6px] h-[6px] bg-red-500 rounded-full absolute -top-2 left-[-2px]"></div>
            </div>

            <h2 className="text-[28px] md:text-[34px] lg:text-[44px] font-semibold leading-[1.15]">
              Choose How You
              <br />
              Want To Eat Today
            </h2>
          </div>

          {/* Right */}
          <p className="text-[13px] md:text-[14px] leading-[1.7] text-[#6B6B6B] max-w-[420px]">
            CALOR'YE HIVE is a unified lifestyle platform combining
            <span className="text-red-500 font-medium">
              {" "}
              NUTRITION, STYLE, and EXPERIENCES.
            </span>
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex justify-center">
          <div
            className="
              flex
              md:flex-row
              flex-col
              gap-2
              md:gap-3
              bg-[#EDEDED]
              p-1.5
              rounded-[20px]
              md:rounded-full
              w-full
              md:w-fit
              max-w-[500px]
              md:max-w-none
            "
          >
            <button
              onClick={() => setActiveTab("subscription")}
              className={`
                px-4 md:px-6
                py-3 md:py-2
                rounded-full
                text-[13px] md:text-[14px]
                font-medium
                transition-all
                whitespace-nowrap
                ${
                  activeTab === "subscription"
                    ? "bg-[#E10600] text-white shadow"
                    : "text-[#444]"
                }
              `}
            >
              Personalized Meal Subscriptions
            </button>

            <button
              onClick={() => setActiveTab("instant")}
              className={`
                px-4 md:px-6
                py-3 md:py-2
                rounded-full
                text-[13px] md:text-[14px]
                font-medium
                transition-all
                whitespace-nowrap
                ${
                  activeTab === "instant"
                    ? "bg-[#E10600] text-white shadow"
                    : "text-[#444]"
                }
              `}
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