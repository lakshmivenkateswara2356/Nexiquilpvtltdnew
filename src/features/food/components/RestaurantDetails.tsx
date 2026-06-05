import {
  ArrowLeft,
  MapPin,
  Share2,
} from "lucide-react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  nearYouRestaurants,
  topPickupRestaurants,
} from "../../../core/api/mockdata";
import Subscriptioncard from "./SubscriptionPlanCard"; 
import Navbar from "../../food/components/Foodnavbar"; 

import { products } from "../../../core/api/productmock";

export default function RestaurantDetails() {
  const navigate = useNavigate();

  const { id } = useParams();

  const restaurants = [
    ...nearYouRestaurants,
    ...topPickupRestaurants,
  ];

  const restaurant = restaurants.find(
    (item) => item.id === Number(id)
  );

  if (!restaurant) {
    return (
      <div className="p-10">
        Restaurant not found
      </div>
    );
  }

  const restaurantProducts = products.filter(
    (product) =>
      product.restaurantId === restaurant.id
  );

  const handleProductClick = (
    productId: number
  ) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className="bg-[#F8F8F8] min-h-screen">

        <Navbar/>
      
      <div className="w-full mx-auto pt-[98px]  py-8">

        {/* Breadcrumb */}
        <div
          className="flex items-center gap-2 px-20  text-sm mb-8 cursor-pointer"
          onClick={() => navigate(-1)}
        >
          
          <ArrowLeft size={16} />
          Home / Restaurant
        </div>

        {/* Hero */}
        <div className="grid grid-cols-2 px-20 gap-1">
          <div>
            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="
                w-[400px]
                h-[300px]
                object-cover
                rounded-[28px]
              "
            />
          </div>

          <div className="flex flex-col justify-center">
            <div
              className="
                inline-flex
                w-fit
                px-3
                py-1
                rounded-full
                bg-green-100
                text-green-600
                text-[10px]
                mb-4
              "
            >
              ★ {restaurant.rating} Rating
            </div>

            <h1
              className="
                text-[24px]
                font-bold
                text-[#111]
                leading-tight
              "
            >
              {restaurant.name}
            </h1>

            <div className="flex gap-8 mt-4">
              <div className="flex items-center text-[12px] gap-1">
                <MapPin
                  size={12}
                  fill="red"
                  color="red"
                />
                {restaurant.location}
              </div>

              <div className="text-[12px]">
                {restaurant.deliveryTime}
              </div>
            </div>

            <p
              className="
                mt-1
                text-[#666]
                leading-8
                text-[14px]
                max-w-[600px]
              "
            >
              Explore a delightful array of cuisines
              including North Indian Specialties,
              Rich Mughlai Dishes, Aromatic
              Biryanis, Fresh Seafood, Flavorful
              Chinese Meals, Delicious Rolls and
              tempting Momos.
            </p>

            <div className="flex gap-4 mt-2">
              <button
                className="
                  px-5
                  
                  h-[40px]
                  text-[13px]
                  rounded-xl
                  bg-[#F8B84E]
                  text-white
                  font-semibold
                "
              >
                Direction
              </button>

              <button
                className="
                  px-5
                  h-[40px]
                  rounded-xl
                  border
                  bg-white
                  flex
                  items-center
                  text-[12px]
                  gap-2
                "
              >
                <Share2 size={12} />
                Share
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mt-4">
          <div
            className="
              bg-white
              rounded-full
              p-1
              flex
              shadow
            "
          >
            <button
              className="
                px-8
                py-2
                rounded-full
                bg-red-600
                text-white
                text-[13px]
              "
            >
              Overview
            </button>

            <button className="px-8 py-2 text-[13px]">
              Reviews
            </button>

            <button className="px-8 py-2 text-[13px]">
              Gallery
            </button>
          </div>
        </div>

        {/* Overview */}
        <div
          className="
            mt-5
            bg-[#F7EFE3]
            rounded-[30px]
            w-full
            p-8
            
          "
        >
          <span
            className="
              text-[10px]
              bg-green-100
              text-green-600
              px-3
              py-1
              rounded-full
            "
          >
            500 kcal per serving
          </span>

          <h2
            className="
              mt-3
              text-[26px]
              font-bold
              text-[#111]
            "
          >
            A Taste That Melts In Every Bite
          </h2>

          <p
            className="
              mt-2
              max-w-[900px]
              text-[#555]
              leading-8
              text-[14px]
            "
          >
            Smoky Chicken Biryani is our signature
            comfort dish — a perfect blend of
            long-grain basmati rice, tender chicken,
            and authentic Mughlai spices.
          </p>

          <div className="mt-1">
            <h3 className="font-bold text-[14px]">
              WHAT MAKES IT SPECIAL:
            </h3>

            <ul className="mt-2 space-y-1 text-[14px]">
              <li>
                • Hand-marinated chicken cooked in
                clay pots
              </li>
              <li>
                • Premium basmati rice infused with
                saffron
              </li>
              <li>
                • Served with mint leaves, fried
                onions & raita
              </li>
              <li>
                • 100% fresh, zero preservatives
              </li>
            </ul>
          </div>

          <div className="mt-5">
            <p className="font-semibold text-[13px] mb-2">
              AVAILABLE FOR:
            </p>

            <button
              className="
                px-6
                h-[40px]
                rounded-lg
                bg-[#F8B84E]
                text-white
                font-semibold
                text-[12px]
              "
            >
              Delivery
            </button>
          </div>
        </div>

        {/* Popular Meals */}
       {/* Popular Meals */}
<div className="mt-7 px-20">
  <h2 className="text-[20px] font-bold mb-5">
    Popular Meals
  </h2>

  <div className="grid lg:grid-cols-4 sm:grid-cols-1 gap-6">
    {restaurantProducts.map((product) => (
      <div
        key={product.id}
        onClick={() =>
          handleProductClick(product.id)
        }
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
        {/* Product Image */}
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

        {/* Glass Card */}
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
            {/* Product Name + Price */}
            <div className="flex items-center justify-between">
              <h3 className="text-white text-[16px] font-semibold truncate">
                {product.name}
              </h3>

              {product.type === "instant" ? (
                <span className="text-white text-[14px] font-semibold">
                  ₹{product.price}
                </span>
              ) : (
                <span className="text-[#F8B84E] text-[12px] font-semibold">
                  Plan
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-white/90 text-[12px] mt-1 line-clamp-1">
              {product.description}
            </p>

            {/* CTA */}
            <button
              type="button"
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
              <span>
                {product.type === "instant"
                  ? "View Meal"
                  : "View Plan"}
              </span>

              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M5 12H19"
                  stroke="#111"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M13 6L19 12L13 18"
                  stroke="#111"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>

      </div>
      <Subscriptioncard/>
    </div>
  );
}