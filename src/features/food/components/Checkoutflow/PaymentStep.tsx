import { useState } from "react";
import {
  ArrowLeft,
  CreditCard,
  // Wallet,
  // Banknote,
} from "lucide-react";

import CheckoutLayout from "../CheckoutLayout";
import OrderSummary from "../OrderSummary";

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function PaymentStep({
  onNext,
  onBack,
}: Props) {
  const [selectedMethod, setSelectedMethod] =
    useState("new-card");

  const methods = [
    {
      id: "visa",
      icon: "💳",
      label: "VISA",
      subLabel: "**** **** **** 1234",
    },
    {
      id: "gpay",
      icon: "🟢",
      label: "Google Pay",
    },
    {
      id: "cod",
      icon: "💵",
      label: "Cash On Delivery",
    },
    {
      id: "new-card",
      icon: <CreditCard size={16} />,
      label: "Add New Credit/Debit Card",
    },
  ];

  return (
    <CheckoutLayout
      left={
        <div>
          {/* Top Header */}
          <div className="flex items-center gap-3 mb-8">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-[28px] font-medium"
            >
              <ArrowLeft size={22} />
              Cart
            </button>
          </div>

          {/* Title */}
          <div className="mb-8">
            <h1 className="text-[30px] font-semibold text-[#222]">
              Payment Info
            </h1>

            {/* Decorative Lines */}
            <div className="flex gap-1 mt-2">
              <div className="w-[70px] h-[3px] bg-[#333]" />
              <div className="w-[35px] h-[3px] bg-[#333]" />
              <div className="w-[35px] h-[3px] bg-[#333]" />
            </div>
          </div>

          {/* Payment Form */}
          <div className="border border-[#D9D9D9] rounded-sm p-5">
            {/* Heading */}
            <h3 className="font-semibold text-[14px] mb-4">
              Select Payment Method{" "}
              <span className="text-red-500">*</span>
            </h3>

            {/* Payment Methods */}
            <div className="space-y-3">
              {methods.map((method) => (
                <label
                  key={method.id}
                  className={`flex items-center gap-4 h-[54px] px-4 border rounded-lg cursor-pointer transition ${
                    selectedMethod === method.id
                      ? "border-[#222] bg-[#FAFAFA]"
                      : "border-[#E5E5E5]"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={
                      selectedMethod === method.id
                    }
                    onChange={() =>
                      setSelectedMethod(method.id)
                    }
                  />

                  <div className="flex items-center gap-3 text-sm">
                    {method.icon}

                    <span className="font-medium">
                      {method.label}
                    </span>

                    {method.subLabel && (
                      <span className="text-[#777] text-xs">
                        {method.subLabel}
                      </span>
                    )}
                  </div>
                </label>
              ))}
            </div>

            {/* Card Form */}
            {selectedMethod === "new-card" && (
              <>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div>
                    <label className="block text-[13px] mb-2 font-medium">
                      Card Holder Name{" "}
                      <span className="text-red-500">
                        *
                      </span>
                    </label>

                    <input
                      placeholder="Enter Name"
                      className="w-full h-[52px] border rounded-xl px-4 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[13px] mb-2 font-medium">
                      Card Number{" "}
                      <span className="text-red-500">
                        *
                      </span>
                    </label>

                    <input
                      placeholder="1234 5678 9101 1121"
                      className="w-full h-[52px] border rounded-xl px-4 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[13px] mb-2 font-medium">
                      Expiration Date{" "}
                      <span className="text-red-500">
                        *
                      </span>
                    </label>

                    <input
                      placeholder="MM/YY"
                      className="w-full h-[52px] border rounded-xl px-4 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[13px] mb-2 font-medium">
                      CVV{" "}
                      <span className="text-red-500">
                        *
                      </span>
                    </label>

                    <input
                      placeholder="123"
                      className="w-full h-[52px] border rounded-xl px-4 text-sm"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Terms */}
            <div className="mt-4 flex items-center gap-2">
              <input
                type="checkbox"
                defaultChecked
              />

              <p className="text-[11px] text-[#666]">
                I have read and agree to the Terms
                and Conditions.
              </p>
            </div>
          </div>

          {/* Button */}
          <button
            onClick={onNext}
            className="
              mt-10
              w-full
              h-[58px]
              rounded-xl
              bg-[#222]
              text-white
              font-semibold
              text-[15px]
              hover:bg-black
              transition
            "
          >
            Place Order (₹245)
          </button>
        </div>
      }
      right={<OrderSummary />}
    />
  );
}