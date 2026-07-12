import {
  Check,
  ChefHat,
  PackageCheck,
  Bike,
  Home,
} from "lucide-react";

interface Props {
  currentStep: number;
}

const steps = [
  {
    title: "Order Placed",
    description:
      "Your order has been successfully placed.",
    icon: PackageCheck,
  },
  {
    title: "Order Confirmed",
    description:
      "Restaurant confirmed your order.",
    icon: Check,
  },
  {
    title: "Preparing Food",
    description:
      "Chef is preparing your delicious meal.",
    icon: ChefHat,
  },
  {
    title: "Out For Delivery",
    description:
      "Delivery partner is on the way.",
    icon: Bike,
  },
  {
    title: "Delivered",
    description:
      "Order delivered successfully.",
    icon: Home,
  },
];

export default function OrderTimeline({
  currentStep,
}: Props) {
  return (
    <div className="bg-white rounded-[28px] border border-[#ECECEC] p-8">
      <h2 className="text-[28px] font-bold text-[#111] mb-8">
        Order Status
      </h2>

      <div className="relative">
        {steps.map((step, index) => {
          const Icon = step.icon;

          const completed =
            index + 1 < currentStep;

          const active =
            index + 1 === currentStep;

          return (
            <div
              key={step.title}
              className="relative flex gap-5 pb-10 last:pb-0"
            >
              {/* Line */}
              {index !== steps.length - 1 && (
                <div
                  className={`absolute left-[18px] top-10 w-[2px] h-full ${
                    index + 1 < currentStep
                      ? "bg-[#22C55E]"
                      : "bg-[#E5E7EB]"
                  }`}
                />
              )}

              {/* Circle */}
              <div
                className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center ${
                  completed
                    ? "bg-[#22C55E] text-white"
                    : active
                    ? "bg-black text-white"
                    : "bg-[#F3F4F6] text-[#9CA3AF]"
                }`}
              >
                <Icon size={18} />
              </div>

              {/* Content */}
              <div className="flex-1 pt-1">
                <div className="flex items-center gap-3">
                  <h3
                    className={`font-semibold text-[17px] ${
                      active
                        ? "text-black"
                        : completed
                        ? "text-black"
                        : "text-[#9CA3AF]"
                    }`}
                  >
                    {step.title}
                  </h3>

                  {active && (
                    <span className="px-3 py-1 rounded-full bg-[#FFF7ED] text-[#F97316] text-xs font-medium">
                      In Progress
                    </span>
                  )}

                  {completed && (
                    <span className="px-3 py-1 rounded-full bg-[#DCFCE7] text-[#16A34A] text-xs font-medium">
                      Completed
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#6B7280] mt-2">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}