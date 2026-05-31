"use client";

import { CheckCircle2 } from "lucide-react";

/* ================= BACKEND DATA ================= */

import { mockServiceDetails } from "../../../core/api/serviceApi";

export default function PricingPlans({
  selected,
  setSelected,
}: any) {
  /* ================= PRICING OPTIONS ================= */

  const pricingPlans =
    mockServiceDetails?.pricingOptions || [];

  return (
    <div
      className="
        w-full
        bg-[#F5F7FC]
        rounded-[24px]
        p-4
        md:p-5
        border
        border-white/60
        shadow-[0_20px_60px_rgba(15,23,42,0.12)]
        hover:shadow-[0_25px_70px_rgba(15,23,42,0.16)]
        transition-all
      "
    >
      {/* ================= HEADER ================= */}

      <div className="flex items-center justify-between mb-5">
        <h2 className="text-[22px] font-bold text-[#1B2B4B]">
          Select Pricing Package
        </h2>

        <p className="text-[11px] font-semibold text-[#243B93]">
          Flexible pricing options
        </p>
      </div>

      {/* ================= CARDS ================= */}

      <div
        className="
          grid
          grid-cols-1
          md:grid-cols-3
          gap-3
          max-w-[900px]
          mx-auto
        "
      >
        {pricingPlans.map(
          (plan: any, index: number) => {
            /* ================= SELECTED ================= */

            const isSelected =
              selected?.pricingOptionId ===
              plan.pricingOptionId;

            return (
              <div
                key={plan.pricingOptionId}
                onClick={() =>
                  setSelected(plan)
                }
                className={`
                  relative
                  rounded-[18px]
                  p-4
                  transition-all
                  duration-300
                  cursor-pointer
                  border

                  ${
                    isSelected
                      ? "bg-[#2f7fb5] text-white border-[#243B93] scale-[1.02] shadow-xl"
                      : "bg-white text-[#1B2B4B] border-gray-200 hover:shadow-md"
                  }
                `}
              >
                {/* ================= BEST VALUE ================= */}

                {index === 1 && (
                  <div
                    className="
                      absolute
                      -top-3
                      left-1/2
                      -translate-x-1/2
                      bg-[#2f7fb5]
                      text-white
                      text-[9px]
                      px-3
                      py-[4px]
                      rounded-full
                      font-semibold
                      whitespace-nowrap
                    "
                  >
                    BEST VALUE
                  </div>
                )}

                {/* ================= TITLE ================= */}

                <h3 className="text-[22px] font-bold">
                  {plan.displayName}
                </h3>

                {/* ================= DESCRIPTION ================= */}

                <p
                  className={`
                    mt-2
                    text-[12px]
                    leading-relaxed

                    ${
                      isSelected
                        ? "text-white/80"
                        : "text-gray-600"
                    }
                  `}
                >
                  {plan.description}
                </p>

                {/* ================= PRICE ================= */}

                <div className="mt-4 flex items-end gap-1">
                  <span className="text-[30px] font-bold leading-none">
                    ₹{plan.price}
                  </span>

                  <span
                    className={`
                      text-[11px]
                      mb-1

                      ${
                        isSelected
                          ? "text-white/70"
                          : "text-gray-500"
                      }
                    `}
                  >
                    /package
                  </span>
                </div>

                {/* ================= FEATURES ================= */}

                <div className="mt-5 flex flex-col gap-3">
                  <div
                    className="
                      flex
                      items-center
                      gap-2
                    "
                  >
                    <CheckCircle2
                      size={15}
                      className={
                        isSelected
                          ? "text-white"
                          : "text-[#243B93]"
                      }
                    />

                    <span
                      className={`
                        text-[12px]

                        ${
                          isSelected
                            ? "text-white/90"
                            : "text-gray-700"
                        }
                      `}
                    >
                      {plan.durationMinutes} Minutes
                      Session
                    </span>
                  </div>

                  <div
                    className="
                      flex
                      items-center
                      gap-2
                    "
                  >
                    <CheckCircle2
                      size={15}
                      className={
                        isSelected
                          ? "text-white"
                          : "text-[#243B93]"
                      }
                    />

                    <span
                      className={`
                        text-[12px]

                        ${
                          isSelected
                            ? "text-white/90"
                            : "text-gray-700"
                        }
                      `}
                    >
                      {
                        plan.sessionsPerBooking
                      }{" "}
                      Sessions Included
                    </span>
                  </div>

                  <div
                    className="
                      flex
                      items-center
                      gap-2
                    "
                  >
                    <CheckCircle2
                      size={15}
                      className={
                        isSelected
                          ? "text-white"
                          : "text-[#243B93]"
                      }
                    />

                    <span
                      className={`
                        text-[12px]

                        ${
                          isSelected
                            ? "text-white/90"
                            : "text-gray-700"
                        }
                      `}
                    >
                      Professional Guided Training
                    </span>
                  </div>
                </div>

                {/* ================= BUTTON ================= */}

                <button
                  className={`
                    mt-12
                    w-full
                    py-2
                    rounded-xl
                    font-semibold
                    text-[13px]
                    transition-all

                    ${
                      isSelected
                        ? "bg-white text-black"
                        : "bg-[#EEF2FF] text-black"
                    }
                  `}
                >
                  {isSelected
                    ? "Selected"
                    : `Select ${plan.displayName}`}
                </button>
              </div>
            );
          }
        )}
      </div>
    </div>
  );
}