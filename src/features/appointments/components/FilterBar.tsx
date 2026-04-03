import { useState } from "react";

interface Props {
  onFilterChange: (filters: any) => void;
}

export default function FilterBar({ onFilterChange }: Props) {
  const [active, setActive] = useState("All");
  const [search, setSearch] = useState("");

  const filters = ["All", "Upcoming", "Past", "My Visits"];

  const handleFilterClick = (item: string) => {
    setActive(item);

    onFilterChange({
      type: item,
      search,
    });
  };

  const handleSearch = (value: string) => {
    setSearch(value);

    onFilterChange({
      type: active,
      search: value,
    });
  };

  return (
    <div className="flex flex-col gap-3 mb-6">

      {/* FILTER BUTTONS */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide">

        {filters.map((item) => (
          <button
            key={item}
            onClick={() => handleFilterClick(item)}
            className={`
              whitespace-nowrap
              px-4 py-1.5 rounded-full text-sm transition
              ${
                active === item
                  ? "bg-[#2F80ED] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }
            `}
          >
            {item}
          </button>
        ))}

      </div>

      {/* RIGHT SIDE CONTROLS */}
      <div className="flex flex-wrap gap-2 items-center">

        {["Category", "Date", "Location", "Sort by", "More"].map((f) => (
          <button
            key={f}
            className="px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-600 hover:bg-gray-200 whitespace-nowrap"
          >
            {f} ⌄
          </button>
        ))}

        {/* SEARCH */}
        <input
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search"
          className="px-3 py-1.5 rounded-full bg-gray-100 text-sm outline-none w-full sm:w-auto"
        />

      </div>
    </div>
  );
}