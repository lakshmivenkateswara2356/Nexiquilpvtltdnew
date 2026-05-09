import { useEffect, useState } from "react";
import ServiceCard from "./ServiceCard";

export default function ServiceSections({ navigate }: any) {
  const [nearYou, setNearYou] = useState([]);
  const [topRated, setTopRated] = useState([]);

  // 🔵 LOCATION BASED API
  useEffect(() => {
    fetch("/api/services/nearby")
      .then((res) => res.json())
      .then((data) => setNearYou(data));
  }, []);

  // ⭐ TOP RATED API
  useEffect(() => {
    fetch("/api/services/top-rated")
      .then((res) => res.json())
      .then((data) => setTopRated(data));
  }, []);

  return (
    <div className="w-full flex flex-col gap-10">

      {/* SECTION 1 */}
      <div>
        <h2 className="text-xl font-semibold mb-4">
          Services Near You / Try at Once
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3  gap-6">
          {nearYou.map((item: any) => (
            <ServiceCard key={item.id} data={item} navigate={navigate} />
          ))}
        </div>
      </div>

      {/* SECTION 2 */}
      <div>
        <h2 className="text-xl font-semibold mb-4">
          Top Rated Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topRated.map((item: any) => (
            <ServiceCard key={item.id} data={item} navigate={navigate} />
          ))}
        </div>
      </div>

    </div>
  );
}