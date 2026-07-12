import {
  BadgeCheck,
  Clock3,
  Receipt,
  Store,
} from "lucide-react";

import CheckoutLayout from "../CheckoutLayout";
import OrderSummary from "../OrderSummary";
import OrderTimeline from "../OrderTimeline";

interface Props {
  onBack: () => void;
  onNext: () => void;
}

export default function OrderConfirmedStep({
 
  onNext,
}: Props) {
  return (
    <CheckoutLayout
      left={
        <div className="space-y-6">
          {/* Confirmation Card */}
          <div className="bg-white rounded-[28px] border border-[#ECECEC] p-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-[#DCFCE7] flex items-center justify-center mb-5">
                <BadgeCheck
                  size={42}
                  className="text-[#16A34A]"
                />
              </div>

              <h1 className="text-[32px] font-bold text-[#111]">
                Order Confirmed
              </h1>

              <p className="text-[#6B7280] mt-3 max-w-[550px]">
                The restaurant has accepted your order
                and started processing it.
              </p>
            </div>

            {/* Info Cards */}
            <div className="grid md:grid-cols-3 gap-5 mt-8">
              <div className="border border-[#ECECEC] rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <Clock3
                    size={22}
                    className="text-[#F59E0B]"
                  />

                  <div>
                    <p className="text-sm text-[#6B7280]">
                      Delivery Time
                    </p>

                    <p className="font-semibold">
                      25 - 35 mins
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-[#ECECEC] rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <Receipt
                    size={22}
                    className="text-[#3B82F6]"
                  />

                  <div>
                    <p className="text-sm text-[#6B7280]">
                      Order ID
                    </p>

                    <p className="font-semibold">
                      #ORD-24589
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-[#ECECEC] rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <Store
                    size={22}
                    className="text-[#8B5CF6]"
                  />

                  <div>
                    <p className="text-sm text-[#6B7280]">
                      Restaurant
                    </p>

                    <p className="font-semibold">
                      Fit Fuel Kitchen
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <OrderTimeline currentStep={2} />

          {/* CTA */}
          <div className="flex justify-end">
            <button
              onClick={onNext}
              className="
                h-[56px]
                px-8
                rounded-xl
                bg-black
                text-white
                font-medium
                hover:opacity-90
              "
            >
              Track Order
            </button>
          </div>
        </div>
      }
      right={<OrderSummary />}
    />
  );
}