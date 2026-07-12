import {
  ArrowLeft,
  ChevronDown,
  // MapPin,
  Star,
  ArrowRight,
} from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import Subscription from "../../food/components/SubscriptionPlanCard"
import { useCart } from "../../food/components/CartContext";
import Navbar from "../../food/components/Foodnavbar";

import { products } from "../../../core/api/productmock";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

const { addToCart } = useCart();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [open, setOpen] = useState("description");

  const handleProductClick = (productId: number) => {
  navigate(`/food/product/${productId}`);
};
  

  if (!product) {
    return (
      <div className="p-10">
        Product not found
      </div>
    );
  }

  const relatedProducts = products
    .filter((item) => item.id !== product.id)
    .slice(0, 3);

  return (
    <div className="bg-[#FAFAFA] min-h-screen">
<Navbar/>
      <div className="max-w-[1320px] mx-auto px-8 pt-[98px] py-8">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-[#666] mb-8">
          <ArrowLeft
            size={16}
            className="cursor-pointer"
            onClick={() => navigate(-1)}
          />
          <span>Home</span>
          <span>/</span>
          <span>Product</span>
        </div>

        {/* Top Section */}
        <div className="grid grid-cols-2 gap-14">

          {/* Left Image */}
          <div>
            <div
              className="
                overflow-hidden
                rounded-[32px]
               
              "
            >
              <img
                src={product.image}
                alt={product.name}
                className="
                  w-full
                  h-[460px]
                  object-cover
                "
              />
            </div>
          </div>

          {/* Right */}
          <div className="pt-2">

            {/* Rating */}
            <div
              className="
                inline-flex
                items-center
                gap-1
                bg-[#EAFBF0]
                text-[#27AE60]
                px-3
                py-1
                rounded-full
                text-xs
                font-medium
              "
            >
              <Star
                size={12}
                fill="currentColor"
              />
              {product.rating} Rating
            </div>

            {/* Title */}
            <h1
              className="
                mt-3
                text-[26px]
                font-bold
                leading-tight
              "
            >
              {product.name}
            </h1>

            {/* Price */}
            <div
              className="
                mt-2
                text-[26px]
                font-bold
              "
            >
              ₹{product.price}
            </div>

            {/* Description */}
            <p
              className="
                mt-2
                text-[#7A7A7A]
                text-[15px]
                leading-7
                max-w-[620px]
              "
            >
              {product.description}
            </p>

            {/* Button */}
           <button
  onClick={() => addToCart(product)}
  className="
    mt-2
    w-full
    h-[40px]
    bg-[#F4B24C]
    hover:bg-[#e8a33a]
    rounded-xl
    text-white
    text-[15px]
    font-semibold
    transition
  "
>
  Add To Cart
</button>

            {/* Accordion */}
            <div className="mt-3 space-y-2">

              {/* Description */}
              <div className="bg-white text-[14px] rounded-xl">
                <button
                  onClick={() =>
                    setOpen(
                      open === "description"
                        ? ""
                        : "description"
                    )
                  }
                  className="
                    w-full
                    flex
                    justify-between
                    items-center
                    p-4
                    text-[14px]
                    font-semibold
                  "
                >
                  Description
                  <ChevronDown size={18} />
                </button>

                {open === "description" && (
                  <div
                    className="
                      px-4
                      pb-4
                      text-[14px]
                      text-[#666]
                      leading-7
                    "
                  >
                    {product.description}
                  </div>
                )}
              </div>

              {/* Ingredients */}
              <div className="bg-white text-[14px] rounded-xl">
                <button
                  onClick={() =>
                    setOpen(
                      open === "ingredients"
                        ? ""
                        : "ingredients"
                    )
                  }
                  className="
                    w-full
                    flex
                    justify-between
                    items-center
                    p-4
                    text-[14px]
                    font-semibold
                  "
                >
                  Ingredients
                  <ChevronDown size={18} />
                </button>

                {open === "ingredients" && (
                  <div
                    className="
                      px-4
                      pb-4
                      text-[14px]
                      text-[#666]
                    "
                  >
                    Bread, Cheese, Fresh
                    Vegetables, Turkey, Sauce
                  </div>
                )}
              </div>

              {/* Allergens */}
              <div className="bg-white text-[14px] rounded-xl">
                <button
                  onClick={() =>
                    setOpen(
                      open === "allergens"
                        ? ""
                        : "allergens"
                    )
                  }
                  className="
                    w-full
                    flex
                    justify-between
                    items-center
                    p-4
                    text-[14px]
                    font-semibold
                  "
                >
                  Allergens
                  <ChevronDown size={18} />
                </button>

                {open === "allergens" && (
                  <div
                    className="
                      px-4
                      pb-4
                      text-[14px]
                      text-[#666]
                    "
                  >
                    Gluten, Dairy
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-10">

          <h2
            className="
              text-center
              text-[24px]
              font-bold
            "
          >
            You Might Also Like
          </h2>

          <p
            className="
              text-center
              text-[#7A7A7A]
              mt-3
              text-[15px]
              max-w-[650px]
              mx-auto
            "
          >
            Discover our top picks that are
            freshly made, bursting with flavor,
            and tailored to help you achieve
            your goals.
          </p>

          <div
            className="
              grid
              lg:grid-cols-4
              sm:grid-cols-1
              gap-8
              mt-12
            "
          >
            {relatedProducts.map((item) => (
             <div
  key={item.id}
 onClick={() => handleProductClick(item.id)}
  className="
    w-[285px]
    h-[300px]
    rounded-[28px]
    overflow-hidden
    relative
    shadow-[0_10px_30px_rgba(0,0,0,0.18)]
    cursor-pointer
    group
  "
>
  {/* Image */}
  <img
    src={product.image}
    alt={product.name}
    className="
      w-full
      h-full
      object-cover
      transition-transform
      duration-500
      group-hover:scale-105
    "
  />

  {/* Glass Overlay */}
  <div className="absolute inset-x-0 bottom-0 p-0">
    <div
      className="
        rounded-[24px]
        p-3
        backdrop-blur-[6px]
        bg-black/30
        border border-white/15
      "
    >
      {/* Name + Price */}
      <div className="flex justify-between items-center">
        <h3 className="text-white text-[16px] font-semibold truncate">
          {product.name}
        </h3>

        <span className="text-white font-semibold">
          ₹{product.price}
        </span>
      </div>

      {/* Description */}
      <p className="text-white/90 text-[12px] mt-1 line-clamp-1">
        {product.description}
      </p>

      {/* Button */}
      <button
        className="
          mt-3
          w-full
          h-[46px]
          rounded-[18px]
          bg-white
          flex
          items-center
          justify-between
          px-5
          text-[13px]
          font-medium
          transition-all
          duration-300
          hover:scale-[1.02]
        "
      >
        <span>View Meal</span>

        <ArrowRight size={18} />
      </button>
    </div>
  </div>
</div>
            ))}
          </div>

        </div>

      </div>
      <Subscription/>
    </div>
  );
}