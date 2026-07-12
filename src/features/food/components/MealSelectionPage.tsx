import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Star,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

const categories = [
  "All",
  "Seafood",
  "Beef",
  "Salad",
  "Chicken",
  "Vegetarian",
];

const weekTabs = [
  "Week 1",
  "Week 2",
  "Week 3",
  "Week 4",
];

const members = [
  "You",
  "Member 2",
  "Member 3",
  "Member 4",
  "Member 5",
];

const meals = [
  {
    id: 1,
    category: "Chicken",
    title: "Fitfuel Kitchen",
    location: "Greater kailash",
    time: "20-25 mins",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800",
  },
  {
    id: 2,
    category: "Salad",
    title: "Fitfuel Kitchen",
    location: "Greater kailash",
    time: "20-25 mins",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800",
  },
  {
    id: 3,
    category: "Vegetarian",
    title: "Fitfuel Kitchen",
    location: "Greater kailash",
    time: "20-25 mins",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800",
  },
  {
    id: 4,
    category: "Beef",
    title: "Fitfuel Kitchen",
    location: "Greater kailash",
    time: "20-25 mins",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800",
  },
  {
    id: 5,
    category: "Salad",
    title: "Fitfuel Kitchen",
    location: "Greater kailash",
    time: "20-25 mins",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800",
  },
  {
    id: 6,
    category: "Seafood",
    title: "Fitfuel Kitchen",
    location: "Greater kailash",
    time: "20-25 mins",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800",
  },
];

export default function MealSelectionPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [selectedMember, setSelectedMember] =
    useState("You");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [selectedWeek, setSelectedWeek] =
    useState("Week 1");

  const filteredMeals = useMemo(() => {
    if (selectedCategory === "All")
      return meals;

    return meals.filter(
      (meal) =>
        meal.category === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <div className="min-h-screen  bg-[white] py-8">

      <div className="w-full lg:px-[70px] sm:px-[10px] mx-auto px-6">

        {/* Breadcrumb */}

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-3 text-[16px] text-[#444] mb-3"
        >
          <ArrowLeft size={20} />
          Home / Plans
        </button>

        {/* Main Card */}

        <div className="bg-white border border-[#e5e5e5] rounded-[32px] p-7">

          {/* Member Selection */}

          <h2 className="font-bold text-[20px] mb-4">
            Select The Individual
          </h2>

          <div className="flex flex-wrap gap-3 mb-4">

            {members.map((member) => (
              <button
                key={member}
                onClick={() =>
                  setSelectedMember(member)
                }
                className={`h-[40px] px-6 rounded-full text-[14px] transition ${
                  selectedMember === member
                    ? "bg-[#dc0000] text-white"
                    : "bg-[#f3f3f3] border border-[#e5e5e5] text-[#666]"
                }`}
              >
                {member}
              </button>
            ))}

          </div>

          {/* Categories */}

          <h2 className="font-bold text-[20px] mb-5">
            Choose Your Category And Meal
          </h2>

          <div className="flex flex-wrap gap-3 mb-5">

            {categories.map((category) => (
              <button
                key={category}
                onClick={() =>
                  setSelectedCategory(category)
                }
                className={`h-[40px] px-6 rounded-full text-[14px] transition ${
                  selectedCategory === category
                    ? "bg-[#4b4b4b] text-white"
                    : "bg-[#f7f7f7] border border-[#e5e5e5]"
                }`}
              >
                {category}
              </button>
            ))}

          </div>

          <div className="border-t mb-8" />

          {/* Week Selection */}

          <h2 className="font-bold text-[20px] mb-4">
            Select Your Meals For This Week
          </h2>

          <div className="flex flex flex-wrap gap-3 mb-8">

            {weekTabs.map((week) => (
              <button
                key={week}
                onClick={() =>
                  setSelectedWeek(week)
                }
                className={`h-[40px] px-6 rounded-full text-[14px] transition ${
                  selectedWeek === week
                    ? "bg-[#dc0000] text-white"
                    : "bg-[#f7f7f7] border border-[#e5e5e5]"
                }`}
              >
                {week}
              </button>
            ))}

          </div>

          {/* Meal Grid */}

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

           {filteredMeals.map((meal) => (
  <div
    key={meal.id}
    className="
      w-full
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
      src={meal.image}
      alt={meal.title}
      className="
        w-full
        h-full
        object-cover
        transition-transform
        duration-500
        group-hover:scale-105
      "
    />

    {/* Category Badge */}
    <div
      className="
        absolute
        top-4
        right-4
        bg-white
        px-4
        py-2
        rounded-full
        text-[12px]
        font-medium
        z-10
      "
    >
      {meal.category}
    </div>

    {/* Glass Bottom Card */}
    <div className="absolute inset-x-0 bottom-0 p-0">
      <div
        className="
          rounded-[24px]
          p-3
          backdrop-blur-[5px]
          bg-black/30
          border
          border-white/15
        "
      >
        {/* Name + Rating */}
        <div className="flex items-center justify-between">
          <h3 className="text-white text-[18px] truncate">
            {meal.title}
          </h3>

          <div className="flex items-center gap-1">
            <Star
              size={16}
              fill="#FDBA4A"
              stroke="#FDBA4A"
            />

            <span className="text-white text-[13px]">
              {meal.rating}
            </span>
          </div>
        </div>

        {/* Location + Time */}
        <div className="flex items-center justify-between mt-1">
          <div className="flex items-center gap-1">
            <MapPin
              size={14}
              fill="red"
              color="red"
            />

            <span className="text-white text-[12px]">
              {meal.location}
            </span>
          </div>

          <span className="text-white text-[12px]">
            {meal.time}
          </span>
        </div>

        {/* View Menu */}
        <button
          type="button"
          className="
            mt-2
            w-full
            h-[46px]
            rounded-[19px]
            bg-white
            flex
            items-center
            justify-between
            px-6
            text-[13px]
            font-medium
            transition-all
            duration-300
            hover:scale-[1.02]
          "
        >
          <span>View Menu</span>

          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  </div>
))}

          </div>

          {/* Week Buttons */}

          <div className="flex justify-between mt-10">

            <button className="w-[180px] h-[50px] rounded-full bg-[#ececec] text-[#666]">
              Previous Week
            </button>

            <button className="w-[180px] h-[50px] rounded-full bg-[#dc0000] text-white">
              Next Week
            </button>

          </div>

        </div>

        {/* Buy Plan */}

       {/* Buy Plan */}

<div className="flex justify-center mt-10">
  <button
    onClick={() => {
      navigate("/checkout", {
        state: {
          isSubscription: true,
          planId: id,
          member: selectedMember,
          week: selectedWeek,
          category: selectedCategory,
          meals: filteredMeals,
          total: 2499,
        },
      });
    }}
    className="
      w-[320px]
      h-[56px]
      rounded-full
      bg-[#F4AA45]
      hover:bg-[#e89d34]
      text-white
      font-semibold
      transition
    "
  >
    Buy Plan
  </button>
</div>

      </div>

    </div>
  );
}