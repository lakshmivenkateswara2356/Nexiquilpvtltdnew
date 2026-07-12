import {
  Search,
  MapPin,
  ChevronDown,
} from "lucide-react";

export default function SearchFilters() {
  return (
    <div
      className="
        bg-white
        px-5
        md:px-8
        lg:px-10
        py-6
        lg:py-8
      "
    >
      <div
        className="
          flex
          flex-col
          lg:flex-row
          gap-4
          lg:gap-6
          items-stretch
          lg:items-center
          justify-between
        "
      >
        {/* Location */}
        <div
          className="
            w-full
            lg:w-[320px]
            h-[45px]
            bg-white
            rounded-full
            border
            px-6
            flex
            items-center
            justify-between
          "
        >
          <div className="flex gap-3 items-center">
            <MapPin
              size={18}
              className="text-red-500"
            />

            <span className="text-[14px] truncate">
              Enter your location
            </span>
          </div>

          <ChevronDown size={18} />
        </div>

        {/* Search */}
        <div
          className="
            w-full
            lg:w-[320px]
            h-[45px]
            bg-white
            rounded-full
            border
            px-6
            flex
            items-center
            justify-between
          "
        >
          <input
            placeholder="Search here..."
            className="
              outline-none
              w-full
              text-[14px]
              bg-transparent
            "
          />

          <Search
            size={18}
            className="shrink-0"
          />
        </div>

        {/* Veg / Non-Veg */}
        <div
          className="
            flex
            bg-white
            border
            rounded-full
            overflow-hidden
            w-full
            lg:w-auto
          "
        >
          <button
            className="
              flex-1
              lg:flex-none
              px-6
              lg:px-10
              py-2
              text-[14px]
              bg-green-100
              hover:bg-green-200
              transition
            "
          >
            Veg
          </button>

          <button
            className="
              flex-1
              lg:flex-none
              px-6
              lg:px-10
              py-2
              text-[14px]
              bg-red-100
              hover:bg-red-200
              transition
            "
          >
            Non-Veg
          </button>
        </div>

        {/* Filter */}
        <button
          className="
            h-[45px]
            w-full
            lg:w-auto
            px-10
            bg-white
            rounded-full
            border
            text-[14px]
            hover:bg-gray-50
            transition
          "
        >
          Filter
        </button>
      </div>
    </div>
  );
}