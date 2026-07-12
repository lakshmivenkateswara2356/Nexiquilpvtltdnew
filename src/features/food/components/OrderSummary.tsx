import { Minus, Plus } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useCart } from "../../food/components/CartContext";

export default function OrderSummary() {
  const {
    cartItems,
    subtotal,
    increaseQty,
    decreaseQty,
  } = useCart();

  const location = useLocation();

  const subscriptionData: any =
    location.state || {};

  const isSubscription =
    subscriptionData?.isSubscription;

  const shipping = isSubscription
    ? 0
    : cartItems.length > 0
    ? 20
    : 0;

  const total = isSubscription
    ? subscriptionData.total || 2499
    : subtotal + shipping;

  const restaurantImage = isSubscription
    ? subscriptionData.meals?.[0]?.image ||
      "https://images.unsplash.com/photo-1513104890138-7c749659a591"
    : cartItems[0]?.image ||
      "https://images.unsplash.com/photo-1513104890138-7c749659a591";

  return (
    <div className="bg-white p-6">
      {/* Heading */}
      <h2 className="text-[20px] font-semibold text-[#222]">
        Order Summary
      </h2>

      <div className="border-b border-[#D9D9D9] mt-2 mb-2" />

      {/* Header */}
      <div className="flex items-center gap-4">
        <img
          src={restaurantImage}
          alt="restaurant"
          className="
            w-[72px]
            h-[72px]
            rounded-[12px]
            object-cover
          "
        />

        <div>
          <h3 className="font-bold text-[18px]">
            {isSubscription
              ? "Subscription Plan"
              : "Fit Fuel Kitchen"}
          </h3>

          <p className="text-[#666] italic text-[14px]">
            {isSubscription
              ? subscriptionData.week
              : "Greater kailash"}
          </p>
        </div>
      </div>

      {/* Items */}
      <div className="mt-4 space-y-5">
        {isSubscription ? (
          subscriptionData.meals?.map(
            (meal: any) => (
              <div
                key={meal.id}
                className="flex items-center justify-between"
              >
                <div>
                  <h4 className="font-medium text-[16px]">
                    {meal.title}
                  </h4>

                  <p className="text-sm text-gray-500">
                    {meal.category}
                  </p>
                </div>

                <span className="font-medium text-green-600">
                  Included
                </span>
              </div>
            )
          )
        ) : (
         cartItems.map((item: any) => (
            <div
              key={item.id}
              className="flex items-center justify-between"
            >
              <div>
                <h4 className="font-medium text-[16px]">
                  {item.name}
                </h4>

                <button className="text-[13px] text-[#444] mt-1">
                  Customize
                  <span className="text-red-500 ml-1">
                    ▼
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-5">
                <div
                  className="
                    flex
                    items-center
                    gap-4
                    px-3
                    h-[36px]
                    rounded-full
                    bg-[#F5F5F5]
                  "
                >
                  <button
                    onClick={() =>
                      decreaseQty(item.id)
                    }
                  >
                    <Minus size={14} />
                  </button>

                  <span className="text-[14px]">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increaseQty(item.id)
                    }
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <span className="font-medium text-[16px]">
                  ₹
                  {item.price *
                    item.quantity}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Instructions */}
      <div
        className="
          mt-6
          bg-[#F5F5F5]
          rounded-[20px]
          p-4
        "
      >
        <h4 className="font-semibold text-[15px]">
          Instructions
        </h4>

        <p className="text-[13px] text-[#666] mt-3">
          {isSubscription
            ? "Subscription meal plan selected."
            : "Lorem ipsum dolor sit amet, consectetur adipiscing elit."}
        </p>
      </div>

      {/* Coupon */}
      <div
        className="
          mt-5
          bg-[#F5F5F5]
          rounded-[24px]
          p-3
          flex
          items-center
          justify-between
        "
      >
        <div>
          <h3 className="text-[14px] text-[#444]">
            You're Eligible For ₹100 OFF
          </h3>

          <p className="text-[#666] text-[15px] mt-4">
            Apply Coupon Code
          </p>

          <p className="font-bold text-[18px] mt-1">
            CALOR'DYE100
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
          alt=""
          className="
            w-[120px]
            h-[120px]
            rounded-full
            object-cover
          "
        />
      </div>

      {/* Coupon Input */}
      <div className="mt-6">
        <div className="border-t border-[#D9D9D9] mb-5" />

        <div className="flex gap-3">
          <input
            placeholder="Gift or discount code"
            className="
              flex-1
              h-[40px]
              px-4
              text-[14px]
              rounded-[14px]
              border
              border-[#BFBFBF]
              outline-none
            "
          />

          <button
            className="
              w-[130px]
              h-[40px]
              rounded-[14px]
              bg-[#B8B8B8]
              text-white
              text-[14px]
            "
          >
            Apply
          </button>
        </div>
      </div>

      {/* Totals */}
      <div className="mt-6">
        <div className="border-t border-[#D9D9D9] pt-5">
          <div className="flex justify-between mb-4">
            <span className="text-[14px]">
              Subtotal
            </span>

            <span className="text-[14px]">
              ₹
              {isSubscription
                ? total
                : subtotal}
            </span>
          </div>

          <div className="flex justify-between mb-4">
            <span className="text-[14px]">
              Shipping
            </span>

            <span className="text-[14px]">
              ₹{shipping}
            </span>
          </div>

          <div className="border-t border-[#D9D9D9] pt-3">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-[18px]">
                  Total
                </h3>

                <p className="text-[#999] text-[12px]">
                  Including taxes
                </p>
              </div>

              <span className="font-semibold text-[18px]">
                ₹{total}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}