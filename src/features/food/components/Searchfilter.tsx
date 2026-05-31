import {
  Search,
  MapPin,
  ChevronDown,
} from "lucide-react";

export default function SearchFilters() {
  return (
    <div className="
      flex
      gap-6
      items-center
      py-8
      px-10
      flex
      items-center
        justify-between
    ">

      <div className="
        w-[320px]
        h-[45px]
        bg-white
        rounded-full
        border
        px-6
        flex
        items-center
        justify-between
      ">
        <div className="flex gap-3">
          <MapPin className="text-red-500" />
          <span className="text-[14px]">Enter your location</span>
        </div>

        <ChevronDown />
      </div>

      <div className="
        w-[320px]
        h-[45px]
        bg-white
        rounded-full
        border
        px-6
        flex
        items-center
        justify-between
      ">
        <input
          placeholder="Search here..."
          className="outline-none w-full"
        />

        <Search />
      </div>

      <div className="
        flex
        bg-white
        border
        rounded-full
        overflow-hidden
      ">
        <button className="px-10 text-[14px] py-2 bg-green-100">
          Veg
        </button>

        <button className="px-10 text-[14px] py-2 bg-red-100">
          Non-Veg
        </button>
      </div>

      <button className="
        h-[45px]
        px-10
        bg-white
        rounded-full
        border
        text-[14px]
      ">
        Filter
      </button>

    </div>
  );
}