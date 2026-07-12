import {
  CheckCircle2,
  Star,
  Receipt,
  Clock3,
  Home,
} from "lucide-react";

import { useState } from "react";

import CheckoutLayout from "../CheckoutLayout";
import OrderSummary from "../OrderSummary";
import OrderTimeline from "../OrderTimeline";

interface Props {
  onBack: () => void;
}

export default function DeliveredStep({
  onBack,
}: Props) {
  const [rating, setRating] = useState(5);

  return (
    <CheckoutLayout
      left={
        <div className="space-y-6">
          {/* Success Card */}
          <div className="bg-white rounded-[28px] border border-[#ECECEC] p-10">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-[#DCFCE7] flex items-center justify-center mb-6">
                <CheckCircle2
                  size={54}
                  className="text-[#16A34A]"
                />
              </div>

              <h1 className="text-[36px] font-bold text-[#111]">
                Order Delivered
              </h1>

              <p className="text-[#6B7280] mt-3 max-w-[600px]">
                Your order has been delivered successfully.
                Thank you for ordering with us.
              </p>
            </div>

            {/* Stats */}
            <div className="grid md:grid-cols-3 gap-5 mt-10">
              <div className="border border-[#ECECEC] rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <Receipt
                    size={20}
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
                  <Clock3
                    size={20}
                    className="text-[#F59E0B]"
                  />

                  <div>
                    <p className="text-sm text-[#6B7280]">
                      Delivery Time
                    </p>

                    <p className="font-semibold">
                      28 mins
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-[#ECECEC] rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <Home
                    size={20}
                    className="text-[#16A34A]"
                  />

                  <div>
                    <p className="text-sm text-[#6B7280]">
                      Status
                    </p>

                    <p className="font-semibold text-[#16A34A]">
                      Delivered
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <OrderTimeline currentStep={5} />

          {/* Rating */}
          <div className="bg-white rounded-[28px] border border-[#ECECEC] p-8">
            <h2 className="text-2xl font-bold mb-2">
              Rate Your Experience
            </h2>

            <p className="text-[#6B7280] mb-6">
              How was your delivery experience?
            </p>

            <div className="flex items-center gap-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                >
                  <Star
                    size={36}
                    className={`transition-all ${
                      star <= rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
            </div>

            <textarea
              placeholder="Leave a review..."
              className="
                mt-6
                w-full
                h-[140px]
                border
                border-[#ECECEC]
                rounded-2xl
                p-4
                resize-none
                outline-none
              "
            />

            <div className="flex gap-3 mt-6">
              <button
                onClick={onBack}
                className="
                  h-[56px]
                  px-8
                  rounded-xl
                  border
                  border-[#ECECEC]
                  font-medium
                "
              >
                Back
              </button>

              <button
                className="
                  h-[56px]
                  px-8
                  rounded-xl
                  bg-black
                  text-white
                  font-medium
                "
              >
                Submit Review
              </button>
            </div>
          </div>
        </div>
      }
      right={<OrderSummary />}
    />
  );
}