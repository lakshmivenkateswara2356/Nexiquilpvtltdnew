import { useEffect, useState } from "react";
import FilterBar from "../components/FilterBar";
import ServiceCard from "../components/ServiceCard";
import { getServices } from "../services/serviceApi";
import { Service } from "../services/service";


export default function ExploreServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [filtered, setFiltered] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getServices().then((res) => {
      setServices(res);
      setFiltered(res);
      setLoading(false);
    });
  }, []);

  const handleFilterChange = ({ type, search }: any) => {
    let data = [...services];

    if (search) {
      data = data.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (type !== "All") {
      data = data.filter((item) =>
        item.category.toLowerCase().includes(type.toLowerCase())
      );
    }

    setFiltered(data);
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  // ✅ Top picks (you can later replace with API flag like isTopPick)
  const topPicks = services.slice(0, 6);

  return (
    <div className="w-[100%] mx-auto py-8">

    {/* HEADER */}
<div className="flex flex-col md:flex-row md:justify-between text-center md:items-start gap-3 mb-6">

  <h1 className="text-xl md:text-2xl font-semibold">
    Instant Scheduling Services
  </h1>

  {/* Divider */}
  <div className="hidden md:block w-[2px] h-[40px] bg-gray-300" />

  <p className="text-sm text-gray-500 max-w-md md:text-right">
    CALOR’YE HIVE is a unified lifestyle platform combining
    NUTRITION, STYLE, and EXPERIENCES.
  </p>

</div>

      {/* FILTER */}
      <FilterBar onFilterChange={handleFilterChange} />

      {/* 🔥 INSTANT CARDS (MAIN GRID) */}
      <div className="mt-6">
        <h2 className="text-[27px] font-semibold mb-4">
          Services near you to try now
        </h2>

        <div className="flex gap-5 overflow-x-auto pb-2 smooth-scroll">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <div className="min-w-[260px] flex-shrink-0">
              <ServiceCard key={item.id} data={item} />
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No services found
            </p>
          )}
        </div>
      </div>

      {/* ⭐ TOP PICKS (BELOW GRID) */}
      <div className="mt-12">
        <h2 className="text-[27px] font-semibold mb-4">
         Top Picks For You
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {topPicks.map((item) => (
            <div key={item.id} className="min-w-[260px] flex-shrink-0">
              <ServiceCard data={item} />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}