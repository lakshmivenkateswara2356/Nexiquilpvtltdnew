import { useState } from "react";
import {
  CreditCard,
  Wallet,
  Landmark,
  PlusCircle,
  ArrowLeft,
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
    useState("card");

  return (
    <CheckoutLayout
      left={
        <div className="bg-white rounded-[28px] border border-[#ECECEC] p-8 lg:p-10">
          {/* Header */}
          <div className="flex items-center gap-3 mb-8">
            <button
              onClick={onBack}
              className="w-10 h-10 rounded-full border flex items-center justify-center"
            >
              <ArrowLeft size={18} />
            </button>

            <div>
              <h1 className="text-[32px] font-bold text-[#111]">
                Payment Information
              </h1>

              <p className="text-[#7A7A7A] mt-1">
                Choose your preferred payment
                method
              </p>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <button
              onClick={() =>
                setSelectedMethod("card")
              }
              className={`h-[90px] rounded-2xl border transition-all flex items-center gap-4 px-5 ${
                selectedMethod === "card"
                  ? "border-black bg-black text-white"
                  : "border-[#E7E7E7]"
              }`}
            >
              <CreditCard size={24} />

              <div className="text-left">
                <p className="font-semibold">
                  Visa Card
                </p>

                <p className="text-sm opacity-80">
                  Pay with card
                </p>
              </div>
            </button>

            <button
              onClick={() =>
                setSelectedMethod("wallet")
              }
              className={`h-[90px] rounded-2xl border transition-all flex items-center gap-4 px-5 ${
                selectedMethod === "wallet"
                  ? "border-black bg-black text-white"
                  : "border-[#E7E7E7]"
              }`}
            >
              <Wallet size={24} />

              <div className="text-left">
                <p className="font-semibold">
                  Google Pay
                </p>

                <p className="text-sm opacity-80">
                  Fast payment
                </p>
              </div>
            </button>

            <button
              onClick={() =>
                setSelectedMethod("cod")
              }
              className={`h-[90px] rounded-2xl border transition-all flex items-center gap-4 px-5 ${
                selectedMethod === "cod"
                  ? "border-black bg-black text-white"
                  : "border-[#E7E7E7]"
              }`}
            >
              <Landmark size={24} />

              <div className="text-left">
                <p className="font-semibold">
                  Cash On Delivery
                </p>

                <p className="text-sm opacity-80">
                  Pay at doorstep
                </p>
              </div>
            </button>

            <button
              onClick={() =>
                setSelectedMethod("new")
              }
              className={`h-[90px] rounded-2xl border transition-all flex items-center gap-4 px-5 ${
                selectedMethod === "new"
                  ? "border-black bg-black text-white"
                  : "border-[#E7E7E7]"
              }`}
            >
              <PlusCircle size={24} />

              <div className="text-left">
                <p className="font-semibold">
                  Add New Card
                </p>

                <p className="text-sm opacity-80">
                  Save for future
                </p>
              </div>
            </button>
          </div>

          {/* Card Form */}
          {(selectedMethod === "card" ||
            selectedMethod === "new") && (
            <>
              <h2 className="text-xl font-semibold mb-5">
                Card Details
              </h2>

              <div className="grid gap-5">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Card Holder Name
                  </label>

                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full h-[58px] px-4 rounded-xl border border-[#E5E5E5] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Card Number
                  </label>

                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full h-[58px] px-4 rounded-xl border border-[#E5E5E5] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Expiry Date
                    </label>

                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full h-[58px] px-4 rounded-xl border border-[#E5E5E5] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      CVV
                    </label>

                    <input
                      type="password"
                      placeholder="***"
                      className="w-full h-[58px] px-4 rounded-xl border border-[#E5E5E5] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Buttons */}
          <div className="flex gap-4 mt-10">
            <button
              onClick={onBack}
              className="h-[56px] px-8 rounded-xl border border-[#DADADA] font-medium"
            >
              Back
            </button>

            <button
              onClick={onNext}
              className="h-[56px] px-10 rounded-xl bg-black text-white font-medium"
            >
              Place Order
            </button>
          </div>
        </div>
      }
      right={<OrderSummary />}
    />
  );
}