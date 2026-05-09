import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface Props {
  onFilterChange: (filters: any) => void;
}

export default function FilterBar({ onFilterChange }: Props) {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const [activeFilters, setActiveFilters] = useState<{
    [key: string]: boolean;
  }>({});

  const tabs = ["All","Starting price","Serviece mode","Rating", "Upcoming Services", "Past Services", "My Visits", "Upcoming"];

  const filters = ["Category", "Date", "City", "Sort by","Within Radious", "More"];

  // 🔥 Emit all filters together
  const emitFilters = (updated: any) => {
    onFilterChange({
      tab: activeTab,
      search,
      filters: activeFilters,
      ...updated,
    });
  };

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    emitFilters({ tab });
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    emitFilters({ search: value });
  };

  const handleFilterClick = (item: string) => {
    const updatedFilters = {
      ...activeFilters,
      [item]: !activeFilters[item],
    };

    setActiveFilters(updatedFilters);
    emitFilters({ filters: updatedFilters });
  };

  return (
    <div className="w-full flex flex-col gap-4 mb-6">

      {/* 🔵 TOP TABS */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabClick(tab)}
            className={`
              whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium
              transition-all duration-200 border
              ${
                activeTab === tab
                  ? "bg-[#2A88BF] text-white border-[#2F80ED] shadow-md"
                  : "bg-[#F5F5F5] text-gray-600 border-gray-200 hover:bg-gray-100"
              }
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ⚙️ FILTER ROW */}
      <div className="flex flex-wrap items-center gap-2">

        {/* FILTER CHIPS */}
        <div className="flex flex-wrap gap-2">
          {filters.map((item) => {
            const isActive = activeFilters[item];

            return (
              <button
                key={item}
                onClick={() => handleFilterClick(item)}
                className={`
                  px-4 py-2 rounded-full text-sm
                  flex items-center gap-1 transition border
                  ${
                    isActive
                      ? "bg-[#2A88BF] text-white border-[#2F80ED]"
                      : "bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200"
                  }
                `}
              >
                {item}
                <ChevronDown
                  size={14}
                  className={`transition-transform ${
                    isActive ? "rotate-180" : ""
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* SEARCH */}
        <div className="ml-auto w-full sm:w-auto">
          <input
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search"
            className="
              w-full sm:w-[220px]
              px-4 py-2 rounded-full
              bg-gray-100 text-sm
              outline-none
              focus:ring-2 focus:ring-[#2F80ED]/30
              transition
            "
          />
        </div>

      </div>
    </div>
  );
}