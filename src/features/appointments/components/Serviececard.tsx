import { useEffect, useState } from "react";

import ServiceCard from "./ServiceCard";

import Serviececarde from "./Servieceallcrd";

interface Props {
  navigate: any;
}

export default function ServiceSections({
  navigate,
}: Props) {
  const [nearYou, setNearYou] =
    useState<any[]>([]);

  const [topRated, setTopRated] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  /* ================= FETCH DATA ================= */

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const [
          nearResponse,
          topResponse,
        ] = await Promise.all([
          fetch("/api/services/nearby"),

          fetch(
            "/api/services/top-rated"
          ),
        ]);

        const nearData =
          await nearResponse.json();

        const topData =
          await topResponse.json();

        setNearYou(nearData || []);

        setTopRated(topData || []);
      } catch (error) {
        console.error(
          "Failed to load services",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  /* ================= LOADING ================= */

  if (loading) {
    return (
      <div className="w-full py-20 text-center text-gray-500">
        Loading services...
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-10">
      {/* ================= SECTION 1 ================= */}

      <div>
        <h2 className="text-xl font-semibold mb-4">
          Services Near You / Tryc
          at Once
        </h2>

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-6
          "
        >
          {nearYou.map((item: any) => (
            <ServiceCard
              key={item.id}
              data={item}
              navigate={navigate}
            />
          ))}
        </div>
      </div>

      {/* ================= SECTION 2 ================= */}

      <div>
        <h2 className="text-xl font-semibold mb-4">
          Top Rated Serviceso
        </h2>

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-3
            gap-6
          "
        >
          {topRated.map((item: any) => (
            <Serviececarde
              key={item.id}
              data={item}
              navigate={navigate}
            />
          ))}
        </div>
      </div>
    </div>
  );
}