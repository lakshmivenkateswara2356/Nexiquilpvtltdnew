import {
  Phone,
  MessageCircle,
  Bike,
  MapPin,
  Clock3,
  Star,
} from "lucide-react";

import CheckoutLayout from "../CheckoutLayout";
import OrderSummary from "../OrderSummary";
import OrderTimeline from "../OrderTimeline";

interface Props {
  onBack: () => void;
  onDelivered: () => void;
}

export default function LiveTrackingStep({
 
  onDelivered,
}: Props) {
  return (
    <CheckoutLayout
      left={
        <div className="space-y-6">
          {/* Header */}
          <div className="bg-white rounded-[28px] border border-[#ECECEC] p-8">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-[32px] font-bold text-[#111]">
                  Live Order Tracking
                </h1>

                <p className="text-[#6B7280] mt-2">
                  Your food is on the way
                </p>
              </div>

              <div className="flex items-center gap-2 bg-[#DCFCE7] px-4 py-2 rounded-full">
                <Bike
                  size={18}
                  className="text-[#16A34A]"
                />

                <span className="text-[#16A34A] font-medium">
                  Out For Delivery
                </span>
              </div>
            </div>
          </div>

          {/* Map Area */}
          <div className="bg-white rounded-[28px] border border-[#ECECEC] overflow-hidden">
            <div className="h-[420px] bg-gradient-to-br from-[#F5F5F5] to-[#E8E8E8] flex items-center justify-center">
              <div className="text-center">
                <MapPin
                  size={52}
                  className="mx-auto text-black mb-4"
                />

                <h3 className="text-xl font-semibold">
                  Live Tracking Map
                </h3>

                <p className="text-[#666] mt-2">
                  Integrate Google Maps API here
                </p>
              </div>
            </div>
          </div>

          {/* Driver Card */}
          <div className="bg-white rounded-[28px] border border-[#ECECEC] p-6">
            <div className="flex items-center justify-between flex-wrap gap-5">
              <div className="flex items-center gap-4">
                <img
                  src="https://i.pravatar.cc/150?img=12"
                  alt="Driver"
                  className="w-16 h-16 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-bold text-lg">
                    Rahul Kumar
                  </h3>

                  <p className="text-[#6B7280] text-sm">
                    Delivery Partner
                  </p>

                  <div className="flex items-center gap-1 mt-1">
                    <Star
                      size={14}
                      className="fill-yellow-400 text-yellow-400"
                    />

                    <span className="text-sm">
                      4.9 Rating
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  className="
                    h-12
                    px-5
                    rounded-xl
                    border
                    flex
                    items-center
                    gap-2
                  "
                >
                  <Phone size={18} />
                  Call
                </button>

                <button
                  className="
                    h-12
                    px-5
                    rounded-xl
                    bg-black
                    text-white
                    flex
                    items-center
                    gap-2
                  "
                >
                  <MessageCircle size={18} />
                  Message
                </button>
              </div>
            </div>
          </div>

          {/* Delivery Info */}
          <div className="grid md:grid-cols-2 gap-5">
            <div className="bg-white rounded-[24px] border border-[#ECECEC] p-5">
              <div className="flex items-center gap-3">
                <Clock3
                  size={20}
                  className="text-[#F59E0B]"
                />

                <div>
                  <p className="text-sm text-[#6B7280]">
                    Estimated Arrival
                  </p>

                  <p className="font-semibold">
                    10 - 15 mins
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[24px] border border-[#ECECEC] p-5">
              <div className="flex items-center gap-3">
                <Bike
                  size={20}
                  className="text-[#16A34A]"
                />

                <div>
                  <p className="text-sm text-[#6B7280]">
                    Vehicle
                  </p>

                  <p className="font-semibold">
                    TS09 AB 4587
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <OrderTimeline currentStep={4} />

          {/* Delivered Button */}
          <div className="flex justify-end">
            <button
              onClick={onDelivered}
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
              Mark Delivered
            </button>
          </div>
        </div>
      }
      right={<OrderSummary />}
    />
  );
}