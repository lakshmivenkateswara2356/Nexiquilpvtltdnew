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
        <div className="bg-white rounded-[24px] p-8 border border-[#ECECEC]">
          <h1 className="text-3xl font-bold mb-8">
            Delivery Address
          </h1>

          <div className="grid md:grid-cols-2 gap-5">
            <input
              placeholder="First Name"
              className="h-14 px-4 border rounded-xl"
            />

            <input
              placeholder="Last Name"
              className="h-14 px-4 border rounded-xl"
            />

            <input
              placeholder="Full Address"
              className="h-14 px-4 border rounded-xl md:col-span-2"
            />

            <input
              placeholder="Street"
              className="h-14 px-4 border rounded-xl md:col-span-2"
            />

            <input
              placeholder="ZIP Code"
              className="h-14 px-4 border rounded-xl"
            />

            <input
              placeholder="Landmark"
              className="h-14 px-4 border rounded-xl"
            />

            <input
              placeholder="State"
              className="h-14 px-4 border rounded-xl"
            />

            <input
              placeholder="City"
              className="h-14 px-4 border rounded-xl"
            />
          </div>

          <button
            onClick={onNext}
            className="mt-8 h-14 px-8 bg-black text-white rounded-xl"
          >
            Continue To Payment
          </button>
        </div>
      }
      right={<OrderSummary />}
    />
  );
}