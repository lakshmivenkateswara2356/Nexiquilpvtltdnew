import { useState } from "react";
import { categories } from "../../../core/api/mockdata";

export default function CategoryTabs() {
  const [selectedCategory, setSelectedCategory] = useState(
    categories[0]?.id
  );

  return (
    <div className="px-8 py-8 bg-white">
      {/* Heading */}
      <h2 className="text-[24px] font-bold text-[#3b3b3b] mb-1">
        Explore Categories
      </h2>

      {/* Categories */}
      <div className="relative">
        <div
          className="
            flex
            items-center
            gap-12
            overflow-x-auto
            scrollbar-hide
            pb-4          "
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category.id;

            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className="
                  relative
                  flex
                  flex-col
                  items-center
                  min-w-fit
                  cursor-pointer
                  group
                "
              >
                {/* Image */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="
                    w-[70px]
                    h-[70px]
                    object-contain
                    transition-transform
                    duration-300
                    group-hover:scale-105
                  "
                />

                {/* Name */}
                <span
                  className={`
                    mt-0
                    text-[14px]
                    font-medium
                    transition-colors
                    duration-300
                    ${
                      isActive
                        ? "text-[#E31B23]"
                        : "text-[#7A7A7A]"
                    }
                  `}
                >
                  {category.name}
                </span>

                {/* Active Indicator */}
                <div
                  className={`
                    absolute
                    -bottom-[18px]
                    h-[8px]
                    rounded-full
                    bg-[#E31B23]
                    transition-all
                    duration-300
                    ${
                      isActive
                        ? "w-[48px]  opacity-100"
                        : "w-0 opacity-0"
                    }
                  `}
                />
              </button>
            );
          })}
        </div>

        {/* Bottom Divider */}
        <div className="absolute left-0 right-0 bottom-0 h-[1px] bg-[#D9D9D9]" />
      </div>
    </div>
  );
}