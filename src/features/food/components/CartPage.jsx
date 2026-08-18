import {
  Minus,
  Plus,
  Trash2,
  ArrowLeft,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import { useCart } from "../../food/components/CartContext";

export default function CartPage() {
  const navigate = useNavigate();

  const {
    cartItems,
    subtotal,
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCart();

  const deliveryFee =
    cartItems.length > 0 ? 40 : 0;

  const total =
    subtotal + deliveryFee;

  return (
    <div className="min-h-screen bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="flex items-center gap-3 mb-10">
          <button
            onClick={() => navigate(-1)}
            className="
              w-10
              h-10
              rounded-full
              bg-white
              flex
              items-center
              justify-center
              shadow-sm
            "
          >
            <ArrowLeft size={18} />
          </button>

          <h1 className="text-3xl font-bold">
            Shopping Cart
          </h1>
        </div>

        {cartItems.length === 0 ? (
          <div
            className="
              bg-white
              rounded-3xl
              p-20
              text-center
            "
          >
            <h2
              className="
                text-2xl
                font-semibold
              "
            >
              Your cart is empty
            </h2>

            <button
              onClick={() =>
                navigate("/foodpage")
              }
              className="
                mt-6
                bg-[#F4B24C]
                text-white
                px-8
                h-12
                rounded-xl
              "
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div
            className="
              grid
              lg:grid-cols-[1fr_380px]
              gap-8
            "
          >
            {/* LEFT */}
            <div className="space-y-5">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="
                    bg-white
                    rounded-2xl sm:rounded-3xl
                    p-4 sm:p-5
                    flex
                    flex-col sm:flex-row
                    sm:items-center
                    justify-between
                    gap-4
                    shadow-sm
                  "
                >
                  <div className="flex gap-4 sm:gap-5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="
                        w-20 sm:w-28
                        h-20 sm:h-28
                        rounded-xl sm:rounded-2xl
                        object-cover
                      "
                    />

                    <div className="flex flex-col justify-between">
                      <div>
                        <h3
                          className="
                            text-base sm:text-lg
                            font-bold
                          "
                        >
                          {item.name}
                        </h3>

                        <p
                          className="
                            text-[#777]
                            mt-1 sm:mt-2
                            text-sm
                          "
                        >
                          ₹{item.price}
                        </p>
                      </div>

                      <button
                        onClick={() =>
                          removeFromCart(
                            item.id
                          )
                        }
                        className="
                          flex
                          items-center
                          gap-2
                          text-red-500
                          mt-2 sm:mt-4
                          text-xs sm:text-sm
                        "
                      >
                        <Trash2 size={15} />
                        Remove
                      </button>
                    </div>
                  </div>

                  <div
                    className="
                      flex
                      flex-row sm:flex-col
                      items-center sm:items-end
                      justify-between sm:justify-start
                      gap-3 sm:gap-4
                      w-full sm:w-auto
                      pt-3 sm:pt-0
                      border-t sm:border-t-0
                    "
                  >
                    <div
                      className="
                        flex
                        items-center
                        gap-3 sm:gap-4
                        border
                        rounded-full
                        px-3
                        py-1.5 sm:py-2
                      "
                    >
                      <button
                        onClick={() =>
                          decreaseQty(
                            item.id
                          )
                        }
                      >
                        <Minus size={15} />
                      </button>

                      <span
                        className="
                          font-semibold
                          text-sm sm:text-base
                        "
                      >
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          increaseQty(
                            item.id
                          )
                        }
                      >
                        <Plus size={15} />
                      </button>
                    </div>

                    <div
                      className="
                        text-lg sm:text-xl
                        font-bold
                      "
                    >
                      ₹
                      {item.price *
                        item.quantity}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT */}
            <div
              className="
                bg-white
                rounded-3xl
                p-6
                h-fit
                sticky
                top-8
                shadow-sm
              "
            >
              <h2
                className="
                  text-xl
                  font-bold
                  mb-6
                "
              >
                Order Summary
              </h2>

              <div
                className="
                  flex
                  justify-between
                  mb-4
                "
              >
                <span>
                  Subtotal
                </span>

                <span>
                  ₹{subtotal}
                </span>
              </div>

              <div
                className="
                  flex
                  justify-between
                  mb-4
                "
              >
                <span>
                  Delivery Fee
                </span>

                <span>
                  ₹{deliveryFee}
                </span>
              </div>

              <div className="border-t my-4" />

              <div
                className="
                  flex
                  justify-between
                  text-xl
                  font-bold
                "
              >
                <span>Total</span>

                <span>
                  ₹{total}
                </span>
              </div>

              <button
  onClick={() => navigate("/checkout")}
  className="
    w-full
    h-14
    mt-8
    bg-[#F4B24C]
    hover:bg-[#e5a640]
    rounded-2xl
    text-white
    font-semibold
    text-lg
  "
>
  Proceed To Checkout
</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}