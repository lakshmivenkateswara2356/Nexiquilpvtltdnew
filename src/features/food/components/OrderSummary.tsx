import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "../../food/components/CartContext";

export default function OrderSummary() {
  const {
    cartItems,
    subtotal,
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCart();

  const deliveryFee = cartItems.length > 0 ? 40 : 0;
  const total = subtotal + deliveryFee;

  return (
    <div className="bg-white rounded-[24px] p-6 shadow-sm border border-[#ECECEC] sticky top-8">
      <h2 className="text-xl font-bold mb-6">
        Order Summary
      </h2>

      <div className="space-y-4 max-h-[400px] overflow-y-auto">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex gap-3 pb-4 border-b"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 rounded-xl object-cover"
            />

            <div className="flex-1">
              <h3 className="font-semibold text-sm">
                {item.name}
              </h3>

              <p className="text-[#666] text-sm mt-1">
                ₹{item.price}
              </p>

              <button
                onClick={() =>
                  removeFromCart(item.id)
                }
                className="flex items-center gap-1 text-red-500 text-xs mt-2"
              >
                <Trash2 size={12} />
                Remove
              </button>
            </div>

            <div className="flex flex-col items-end justify-between">
              <div className="flex items-center gap-2 border rounded-full px-2 py-1">
                <button
                  onClick={() =>
                    decreaseQty(item.id)
                  }
                >
                  <Minus size={12} />
                </button>

                <span className="text-sm font-medium">
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    increaseQty(item.id)
                  }
                >
                  <Plus size={12} />
                </button>
              </div>

              <span className="font-bold">
                ₹{item.price * item.quantity}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₹{subtotal}</span>
        </div>

        <div className="flex justify-between">
          <span>Delivery Fee</span>
          <span>₹{deliveryFee}</span>
        </div>

        <div className="border-t pt-3 flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
      </div>
    </div>
  );
}