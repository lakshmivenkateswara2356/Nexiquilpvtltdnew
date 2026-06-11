"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

import FilterBar from "../components/FilterBar";
import ServiceCard from "../components/ServiceCard";
import Serviceallcard from "../components/Servieceallcrd";

/* ================= APIs ================= */

import { getServices } from "../services/serviceApi";
import { getServicesAll } from "../services/allservicesapi";

/* ================= TYPES ================= */

interface Service {
  id: string;
  category: string;
  title: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  meetingTypes: string[];
  image: string;
  isActive: boolean;
}

export default function ExploreServices({
  isSidebarOpen = false,
}: {
  isSidebarOpen?: boolean;
}) {
  /* ================= TOP PICKS ================= */

  const [services, setServices] = useState<
    Service[]
  >([]);

  /* ================= ALL SERVICES ================= */

  const [allServices, setAllServices] =
    useState<Service[]>([]);

  const [filtered, setFiltered] = useState<
    Service[]
  >([]);

  /* ================= PAGINATION ================= */

  const [page, setPage] = useState(0);

  const [hasMore, setHasMore] =
    useState(true);

  /* ================= LOADING ================= */

  const [loading, setLoading] =
    useState(true);

  const [loadingMore, setLoadingMore] =
    useState(false);

  /* ================= FILTER ================= */

  const [filterType, setFilterType] =
    useState("All");

  const [searchText, setSearchText] =
    useState("");

  /* ================= FETCH INITIAL ================= */

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setLoading(true);

      /* ================= TOP PICKS API ================= */

      const topPicksData =
        await getServices();

      setServices(topPicksData);

      /* ================= ALL SERVICES API ================= */

      const response =
        await getServicesAll(0, 20);

      setAllServices(response.content);

      setFiltered(response.content);

      setHasMore(response.hasMore);

      setPage(0);
    } catch (error) {
      console.log(
        "ERROR FETCHING SERVICES:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  /* ================= LOAD MORE ================= */

  const handleLoadMore = async () => {
    try {
      setLoadingMore(true);

      const nextPage = page + 1;

      const response =
        await getServicesAll(
          nextPage,
          20
        );

      const updatedServices = [
        ...allServices,
        ...response.content,
      ];

      setAllServices(updatedServices);

      /* ================= APPLY FILTER AGAIN ================= */

      let data = [...updatedServices];

      if (searchText) {
        data = data.filter((item) =>
          item.title
            .toLowerCase()
            .includes(
              searchText.toLowerCase()
            )
        );
      }

      if (filterType !== "All") {
        data = data.filter((item) =>
          item.category
            .toLowerCase()
            .includes(
              filterType.toLowerCase()
            )
        );
      }

      setFiltered(data);

      setPage(nextPage);

      setHasMore(response.hasMore);
    } catch (error) {
      console.log(
        "LOAD MORE ERROR:",
        error
      );
    } finally {
      setLoadingMore(false);
    }
  };

  /* ================= FILTER ================= */

  const handleFilterChange = ({
    type,
    search,
  }: {
    type: string;
    search: string;
  }) => {
    setFilterType(type);

    setSearchText(search);

    let data = [...allServices];

    /* ================= SEARCH ================= */

    if (search) {
      data = data.filter((item) =>
        item.title
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    /* ================= CATEGORY ================= */

    if (type !== "All") {
      data = data.filter((item) =>
        item.category
          .toLowerCase()
          .includes(type.toLowerCase())
      );
    }

    setFiltered(data);
  };

  /* ================= LOADING ================= */

  if (loading) {
    return (
      <div className="w-full py-24 flex justify-center items-center">
        <div className="text-gray-500 text-sm">
          Loading services...
        </div>
      </div>
    );
  }

  /* ================= TOP PICKS ================= */

  const topPicks = services.slice(0, 8);

  return (
    <div className="w-full px-2 md:px-4 py-8">
      {/* ================= HEADER ================= */}

      <div
        className="
          flex
          flex-col
          lg:flex-row
          lg:items-center
          lg:justify-between
          gap-5
          mb-8
        "
      >
        <div>
          <h1
            className="
              text-[28px]
              md:text-[34px]
              font-semibold
              tracking-[-0.5px]
              text-black
            "
          >
            Instant Scheduling Services
          </h1>

          <p
            className="
              mt-2
              text-sm
              text-gray-500
              max-w-[650px]
              leading-relaxed
            "
          >
            CALOR’YE HIVE is a unified
            lifestyle platform combining
            nutrition, wellness, premium
            experiences, personal styling,
            and modern digital services.
          </p>
        </div>

        <div
          className="
            flex
            items-center
            gap-2
            text-sm
            text-gray-400
            whitespace-nowrap
          "
        >
          <span>
            {filtered.length} Services
            Available
          </span>
        </div>
      </div>

      {/* ================= FILTER ================= */}

      <FilterBar
        onFilterChange={
          handleFilterChange
        }
      />

      {/* ================= TOP PICKS ================= */}

      <div className="mt-10 ">
        <div className="flex items-center justify-between mb-5">
          <h2
            className="
              text-[24px]
              font-semibold
              tracking-[-0.3px]
            "
          >
            Top Picks
          </h2>

          <button
            className="
              text-sm
              text-gray-500
              hover:text-black
              transition-all
            "
          >
            View All
          </button>
        </div>

        <div
          className={`
            grid
            transition-all
            duration-300
            gap-6

            ${
              isSidebarOpen
                ? `
                  grid-cols-1
                  sm:grid-cols-2
                  xl:grid-cols-3
                `
                : `
                  grid-cols-1
                  sm:grid-cols-2
                  lg:grid-cols-3
                  2xl:grid-cols-5
                `
            }
          `}
        >
          {topPicks.map((item) => (
            <div
              key={item.id}
              className="
                min-w-[290px]
                max-w-[290px]
                flex-shrink-0
              "
            >
              <ServiceCard
                data={item}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ================= ALL SERVICES ================= */}

      <div className="mt-14">
        <div className="flex items-center justify-between mb-6">
          <h2
            className="
              text-[24px]
              font-semibold
              tracking-[-0.3px]
            "
          >
            All Services
          </h2>

          <span className="text-sm text-gray-500">
            Showing {filtered.length} Services
          </span>
        </div>

        {/* ================= GRID ================= */}

        <div
          className={`
            grid
            transition-all
            duration-300
            gap-6

            ${
              isSidebarOpen
                ? `
                  grid-cols-1
                  sm:grid-cols-2
                  xl:grid-cols-3
                `
                : `
                  grid-cols-1
                  sm:grid-cols-2
                  lg:grid-cols-3
                  2xl:grid-cols-5
                `
            }
          `}
        >
          {filtered.map((item) => (
            <div
              key={item.id}
              className="w-full"
            >
              <Serviceallcard
                data={item}
              />
            </div>
          ))}
        </div>

        {/* ================= LOAD MORE ================= */}

        {hasMore && (
          <div className="flex justify-center mt-12">
            <button
              onClick={handleLoadMore}
              disabled={loadingMore}
              className="
                group
                h-[56px]
                px-7
                rounded-full
                bg-black
                text-white
                flex
                items-center
                gap-3
                hover:scale-[1.02]
                transition-all
                duration-300
                shadow-lg
                disabled:opacity-50
              "
            >
              <span className="text-sm font-medium">
                {loadingMore
                  ? "Loading..."
                  : "Show More"}
              </span>

              <div
                className="
                  w-8
                  h-8
                  rounded-full
                  bg-white
                  text-black
                  flex
                  items-center
                  justify-center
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