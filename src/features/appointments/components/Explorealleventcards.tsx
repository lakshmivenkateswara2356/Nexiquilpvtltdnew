import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

import FilterBar from "../components/FilterBar";
import ServiceCard from "../components/ServiceCard";

import { getServices } from "../services/serviceApi";
import { Service } from "../services/service";

interface Props {
  isSidebarOpen?: boolean;
}

export default function ExploreServices({
  isSidebarOpen = false,
}: Props) {

  const [services, setServices] = useState<Service[]>([]);
  const [filtered, setFiltered] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  /* SHOW 20 INITIALLY */

  const [visibleCount, setVisibleCount] = useState(20);

  useEffect(() => {

    getServices().then((res) => {
      setServices(res);
      setFiltered(res);
      setLoading(false);
    });

  }, []);

  /* FILTER */

  const handleFilterChange = ({
    type,
    search,
  }: any) => {

    let data = [...services];

    if (search) {
      data = data.filter((item) =>
        item.title
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (type !== "All") {
      data = data.filter((item) =>
        item.category
          .toLowerCase()
          .includes(type.toLowerCase())
      );
    }

    setFiltered(data);

    /* RESET TO 20 AFTER FILTER */

    setVisibleCount(20);
  };

  /* LOADING */

  if (loading) {
    return (
      <div className="p-10 text-center">
        Loading...
      </div>
    );
  }

  /* TOP PICKS */

  const topPicks = services.slice(0, 8);

  /* CURRENT SERVICES */

  const visibleServices = filtered.slice(
    0,
    visibleCount
  );

  /* LOAD MORE */

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 20);
  };

  return (
    <div className="w-full mx-auto py-8 transition-all duration-300">

      {/* HEADER */}

      <div className="flex flex-col md:flex-row md:justify-between text-center md:items-start gap-3 mb-6">

        <h1 className="text-xl md:text-2xl font-semibold">
          Instant Scheduling Services
        </h1>

        <div className="hidden md:block w-[2px] h-[40px] bg-gray-300" />

        <p className="text-sm text-gray-500 max-w-md md:text-right">
          CALOR’YE HIVE is a unified lifestyle platform
          combining NUTRITION, STYLE, and EXPERIENCES.
        </p>

      </div>

      {/* FILTER */}

      <FilterBar
        onFilterChange={handleFilterChange}
      />

      {/* ===================== */}
      {/* 🔥 TOP PICKS */}
      {/* ===================== */}

      <div className="mt-8">

        <h2 className="text-[22px] font-semibold mb-4">
          Top Picks
        </h2>

        <div
          className="
            flex gap-6
            overflow-x-auto
            p-3
            scroll-smooth
          "
        >

          {filtered.map((item) => (
            <div
              key={item.id}
              className="min-w-[280px] flex-shrink-0"
            >
              <ServiceCard data={item} />
            </div>
          ))}

        </div>

      </div>

      {/* ===================== */}
      {/* ⭐ ALL SERVICES */}
      {/* ===================== */}

      <div className="mt-12">

        <div className="flex items-center justify-between mb-4">

          <h2 className="text-[22px] font-semibold">
            All Services
          </h2>

          <span className="text-sm text-gray-500">
            Showing {visibleServices.length} of {filtered.length}
          </span>

        </div>

        {/* GRID */}

        <div
          className={`
            grid
            gap-[14px]
            transition-all
            p-2
            duration-300

            ${
              isSidebarOpen
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            }
          `}
        >

          {visibleServices.map((item) => (
            <div
              key={item.id}
              className="w-full"
            >
              <ServiceCard data={item} />
            </div>
          ))}

        </div>

        {/* LOAD MORE BUTTON */}

        {visibleCount < filtered.length && (

          <div className="flex justify-center mt-10">

            <button
              onClick={handleLoadMore}
              className="
                group
                flex items-center gap-3
                bg-black text-white
                px-6 py-3
                rounded-full
                hover:scale-105
                transition-all duration-300
                shadow-lg
              "
            >

              <span className="text-sm font-medium">
                Explore More
              </span>

              <div
                className="
                  w-7 h-7
                  rounded-full
                  bg-white text-black
                  flex items-center justify-center
                  group-hover:translate-x-1
                  transition-all
                "
              >
                <ArrowRight size={16} />
              </div>

            </button>

          </div>

        )}

      </div>

    </div>
  );
}