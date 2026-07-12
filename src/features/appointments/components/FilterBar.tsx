"use client";

import { useState, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

// ✅ IMPORT BACKEND DATA
import {
  getAvailableFilters,
  AvailableFilters,
} from "../services/filtersApi";

interface Props {
  onFilterChange: (filters: any) => void;
}

export default function FilterBar({ onFilterChange }: Props) {
  /* ================= BACKEND FILTER DATA ================= */

  const [availableFilters, setAvailableFilters] =
  useState<AvailableFilters>({
    categories: [],
    subCategories: [],
    serviceModes: [],
    pricingStrategies: [],
    cities: [],
  });

  

const [loading, setLoading] = useState(true);

useEffect(() => {
  loadFilters();
}, []);

const loadFilters = async () => {
  try {
    const data = await getAvailableFilters();

    console.log("Filters API Response:", data);

    setAvailableFilters(data);
  } catch (error) {
    console.error("Failed to load filters:", error);
  } finally {
    setLoading(false);
  }
};

  // ✅ Tabs from backend
 

  const toptabs =[
    "All",
    "Starting price",
    "Rating",
    "Upcoming serviecs",
    "My visits"
  ]

  /* ================= STATES ================= */

  const [activeTab, setActiveTab] = useState("All");

  const [search, setSearch] = useState("");

  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const [selectedFilters, setSelectedFilters] = useState<any>({
    category: [],
    subCategory: [],
    city: [],
    serviceMode: [],
    pricingStrategy: [],
    radius: "",
    sortBy: "",
    instantOnly: false,
  });

  /* ================= FILTER OPTIONS ================= */

  const filterOptions = {
    Category: availableFilters.categories || [],

    "Sub Category": availableFilters.subCategories || [],

    City: availableFilters.cities || [],

    "Service Mode": availableFilters.serviceModes || [],

    Pricing: availableFilters.pricingStrategies || [],

    Radius: ["5 KM", "10 KM", "25 KM", "50 KM"],

    "Sort by": [
      "Top Rated",
      "Nearest",
      "Lowest Price",
      "Highest Price",
      "Most Popular",
    ],

    More: ["Instant Booking Only"],
  };

  /* ================= EMIT FILTERS ================= */

  const emitFilters = (updated: any = {}) => {
    onFilterChange({
      tab: activeTab,
      search,
      ...selectedFilters,
      ...updated,
    });
  };

  /* ================= TAB CLICK ================= */

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);

    emitFilters({
      tab,
    });
  };

  /* ================= SEARCH ================= */

  const handleSearch = (value: string) => {
    setSearch(value);

    emitFilters({
      search: value,
    });
  };

  /* ================= DROPDOWN TOGGLE ================= */

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  /* ================= MULTI SELECT ================= */

  const handleMultiSelect = (
    key: string,
    value: string
  ) => {
    const existing = selectedFilters[key] || [];

    let updatedValues = [];

    if (existing.includes(value)) {
      updatedValues = existing.filter(
        (item: string) => item !== value
      );
    } else {
      updatedValues = [...existing, value];
    }

    const updatedFilters = {
      ...selectedFilters,
      [key]: updatedValues,
    };

    setSelectedFilters(updatedFilters);

    emitFilters(updatedFilters);
  };

  /* ================= SINGLE SELECT ================= */

  const handleSingleSelect = (
    key: string,
    value: string
  ) => {
    const updatedFilters = {
      ...selectedFilters,
      [key]: value,
    };

    setSelectedFilters(updatedFilters);

    emitFilters(updatedFilters);

    setOpenDropdown(null);
  };

  /* ================= MORE FILTER ================= */

  const handleMoreFilter = () => {
    const updatedFilters = {
      ...selectedFilters,
      instantOnly: !selectedFilters.instantOnly,
    };

    setSelectedFilters(updatedFilters);

    emitFilters(updatedFilters);
  };


  if (loading) {
  return (
    <div className="p-4 text-center">
      Loading filters...
    </div>
  );
}


console.log("availableFilters state:", availableFilters);
  return (
    <div className="w-full flex flex-col gap-4 mb-6">
      {/* ================= TOP TABS ================= */}

      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {toptabs.map((toptabs) => (
          <button
            key={toptabs}
            onClick={() => handleTabClick(toptabs)}
            className={`
              whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium
              transition-all duration-200 border
              ${
                activeTab === toptabs
                  ? "bg-[#2A88BF] text-white border-[#2F80ED] shadow-md"
                  : "bg-[#F5F5F5] text-gray-600 border-gray-200 hover:bg-gray-100"
              }
            `}
          >
            {toptabs}
          </button>
        ))}
      </div>

      {/* ================= FILTER ROW ================= */}

      <div className="flex flex-wrap items-center  gap-2 relative">
        {/* CATEGORY */}

        {Object.keys(filterOptions).map((filterName) => (
          <div key={filterName} className="relative">
            <button
              onClick={() => toggleDropdown(filterName)}
              className={`
                px-4 py-2 rounded-full text-sm
                flex items-center gap-1 transition border
                ${
                  openDropdown === filterName
                    ? "bg-[#2A88BF] text-white border-[#2F80ED]"
                    : "bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200"
                }
              `}
            >
              {filterName}

              <ChevronDown
                size={14}
                className={`transition-transform ${
                  openDropdown === filterName
                    ? "rotate-180"
                    : ""
                }`}
              />
            </button>

            {/* ================= DROPDOWN ================= */}

            {openDropdown === filterName && (
              <div
                className="
                  absolute top-12 left-0 z-50
                  min-w-[220px]
                  bg-white border border-gray-200
                  rounded-2xl shadow-xl
                  p-2
                  max-h-[300px]
                  overflow-y-auto
                "
              >
                {filterOptions[
                  filterName as keyof typeof filterOptions
                ].map((item: string) => {
                  /* ===== CATEGORY ===== */

                  if (filterName === "Category") {
                    const selected =
                      selectedFilters.category.includes(
                        item
                      );

                    return (
                      <button
                        key={item}
                        onClick={() =>
                          handleMultiSelect(
                            "category",
                            item
                          )
                        }
                        className="
                          w-full px-3 py-2 rounded-xl
                          flex items-center justify-between
                          text-sm hover:bg-gray-100
                        "
                      >
                        {item}

                        {selected && (
                          <Check size={16} />
                        )}
                      </button>
                    );
                  }

                  /* ===== SUB CATEGORY ===== */

                  if (filterName === "Sub Category") {
                    const selected =
                      selectedFilters.subCategory.includes(
                        item
                      );

                    return (
                      <button
                        key={item}
                        onClick={() =>
                          handleMultiSelect(
                            "subCategory",
                            item
                          )
                        }
                        className="
                          w-full px-3 py-2 rounded-xl
                          flex items-center justify-between
                          text-sm hover:bg-gray-100
                        "
                      >
                        {item}

                        {selected && (
                          <Check size={16} />
                        )}
                      </button>
                    );
                  }

                  /* ===== CITY ===== */

                  if (filterName === "City") {
                    const selected =
                      selectedFilters.city.includes(item);

                    return (
                      <button
                        key={item}
                        onClick={() =>
                          handleMultiSelect("city", item)
                        }
                        className="
                          w-full px-3 py-2 rounded-xl
                          flex items-center justify-between
                          text-sm hover:bg-gray-100
                        "
                      >
                        {item}

                        {selected && (
                          <Check size={16} />
                        )}
                      </button>
                    );
                  }

                  /* ===== SERVICE MODE ===== */

                  if (filterName === "Service Mode") {
                    const selected =
                      selectedFilters.serviceMode.includes(
                        item
                      );

                    return (
                      <button
                        key={item}
                        onClick={() =>
                          handleMultiSelect(
                            "serviceMode",
                            item
                          )
                        }
                        className="
                          w-full px-3 py-2 rounded-xl
                          flex items-center justify-between
                          text-sm hover:bg-gray-100
                        "
                      >
                        {item}

                        {selected && (
                          <Check size={16} />
                        )}
                      </button>
                    );
                  }

                  /* ===== PRICING ===== */

                  if (filterName === "Pricing") {
                    const selected =
                      selectedFilters.pricingStrategy.includes(
                        item
                      );

                    return (
                      <button
                        key={item}
                        onClick={() =>
                          handleMultiSelect(
                            "pricingStrategy",
                            item
                          )
                        }
                        className="
                          w-full px-3 py-2 rounded-xl
                          flex items-center justify-between
                          text-sm hover:bg-gray-100
                        "
                      >
                        {item}

                        {selected && (
                          <Check size={16} />
                        )}
                      </button>
                    );
                  }

                  /* ===== RADIUS ===== */

                  if (filterName === "Radius") {
                    return (
                      <button
                        key={item}
                        onClick={() =>
                          handleSingleSelect(
                            "radius",
                            item
                          )
                        }
                        className="
                          w-full text-left px-3 py-2
                          rounded-xl text-sm
                          hover:bg-gray-100
                        "
                      >
                        {item}
                      </button>
                    );
                  }

                  /* ===== SORT ===== */

                  if (filterName === "Sort by") {
                    return (
                      <button
                        key={item}
                        onClick={() =>
                          handleSingleSelect(
                            "sortBy",
                            item
                          )
                        }
                        className="
                          w-full text-left px-3 py-2
                          rounded-xl text-sm
                          hover:bg-gray-100
                        "
                      >
                        {item}
                      </button>
                    );
                  }

                  /* ===== MORE ===== */

                  if (filterName === "More") {
                    return (
                      <button
                        key={item}
                        onClick={handleMoreFilter}
                        className="
                          w-full px-3 py-2 rounded-xl
                          flex items-center justify-between
                          text-sm hover:bg-gray-100
                        "
                      >
                        {item}

                        {selectedFilters.instantOnly && (
                          <Check size={16} />
                        )}
                      </button>
                    );
                  }

                  return null;
                })}
              </div>
            )}
          </div>
        ))}

        {/* ================= SEARCH ================= */}

        <div className="ml-auto w-full sm:w-auto">
          <input
            value={search}
            onChange={(e) =>
              handleSearch(e.target.value)
            }
            placeholder="Search services..."
            className="
              w-full sm:w-[250px]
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