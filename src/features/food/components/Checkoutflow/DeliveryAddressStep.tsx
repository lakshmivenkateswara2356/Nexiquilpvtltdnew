import { ArrowLeft } from "lucide-react";
import CheckoutLayout from "../CheckoutLayout";
import OrderSummary from "../OrderSummary";

interface Props {
  onNext: () => void;
}

export default function DeliveryAddressStep({
  onNext,
}: Props) {
  return (
    <CheckoutLayout
      left={
        <div className="bg-white p-6 md:p-8">
          {/* Header */}
          <div className="flex items-center gap-3 mb-3">
            <button className="hover:opacity-70 transition">
              <ArrowLeft size={22} />
            </button>

            <h1 className="text-[20px] font-semibold text-[#222]">
              Cart
            </h1>
          </div>

          {/* Section Title */}
          <h2 className="text-[22px] font-semibold text-[#222] mb-3">
            Your details
          </h2>

          {/* Form */}
          <div className="space-y-3">
            {/* First / Last Name */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[14px] font-medium mb-2">
                  First Name
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  placeholder="Enter First Name"
                  className="
                    w-full
                    h-[46px]
                    px-4
                    rounded-[16px]
                    border
                    border-[#E3E3E3]
                    outline-none
                    text-[14px]
                  "
                />
              </div>

              <div>
                <label className="block text-[14px] font-medium mb-2">
                  Last Name
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  placeholder="Enter Last Name"
                  className="
                    w-full
                    h-[46px]
                    px-4
                    rounded-[16px]
                    border
                    border-[#E3E3E3]
                    outline-none
                    text-[14px]
                  "
                />
              </div>
            </div>

            {/* Full Address */}
            <div>
              <label className="block text-[14px] font-medium mb-2">
                Full Address
                <span className="text-red-500 ml-1">*</span>
              </label>

              <input
                placeholder="Enter Full Address"
                className="
                  w-full
                  h-[46px]
                  px-4
                  rounded-[16px]
                  border
                  border-[#E3E3E3]
                  outline-none
                  text-[14px]
                "
              />
            </div>

            {/* Street */}
            <div>
              <label className="block text-[14px] font-medium mb-2">
                Street
                <span className="text-red-500 ml-1">*</span>
              </label>

              <input
                placeholder="Enter Street No"
                className="
                  w-full
                  h-[46px]
                  px-4
                  rounded-[16px]
                  border
                  border-[#E3E3E3]
                  outline-none
                  text-[14px]
                "
              />
            </div>

            {/* ZIP / Landmark */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[14px] font-medium mb-2">
                  ZIP Code
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  placeholder="Enter Zip Code"
                  className="
                    w-full
                    h-[46px]
                    px-4
                    rounded-[16px]
                    border
                    border-[#E3E3E3]
                    outline-none
                    text-[14px]
                  "
                />
              </div>

              <div>
                <label className="block text-[14px] font-medium mb-2">
                  LandMark
                  <span className="text-[#999] font-normal">
                    {" "}
                    (optional)
                  </span>
                </label>

                <input
                  placeholder="Enter Landmark"
                  className="
                    w-full
                    h-[46px]
                    px-4
                    rounded-[16px]
                    border
                    border-[#E3E3E3]
                    outline-none
                    text-[14px]
                  "
                />
              </div>
            </div>

            {/* State / City */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[14px] font-medium mb-2">
                  State
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  placeholder="Enter State"
                  className="
                    w-full
                    h-[46px]
                    px-4
                    rounded-[16px]
                    border
                    border-[#E3E3E3]
                    outline-none
                    text-[14px]
                  "
                />
              </div>

              <div>
                <label className="block text-[14px] font-medium mb-2">
                  City
                  <span className="text-red-500 ml-1">*</span>
                </label>

                <input
                  placeholder="Enter City"
                  className="
                    w-full
                    h-[46px]
                    px-4
                    rounded-[16px]
                    border
                    border-[#E3E3E3]
                    outline-none
                    text-[14px]
                  "
                />
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-[14px] font-semibold mb-2">
                Select Payment Method
                <span className="text-red-500 ml-1">*</span>
              </label>

              <select
                className="
                  w-full
                  h-[46px]
                  px-4
                  rounded-[16px]
                  border
                  border-[#E3E3E3]
                  bg-white
                  outline-none
                "
              >
                <option>Select Payment Method</option>
                <option>Cash On Delivery</option>
                <option>UPI</option>
                <option>Credit Card</option>
                <option>Debit Card</option>
              </select>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2 pt-1">
              <input
                type="checkbox"
                className="mt-1"
              />

              <p className="text-[12px] text-[#666]">
                I have read and agree to the Terms and
                Conditions.
              </p>
            </div>

            {/* Button */}
            <button
              onClick={onNext}
              className="
                w-full
                h-[46px]
                rounded-[16px]
                bg-[#1E1E1E]
                text-white
                font-semibold
                text-[15px]
                mt-4
                hover:bg-black
                transition
              "
            >
              Next
            </button>
          </div>
        </div>
      }
      right={<OrderSummary />}
    />
  );
}