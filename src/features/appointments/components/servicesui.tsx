import { useState, useMemo, useCallback, memo } from "react";

type Service = {
  title: string;
  short: string;
  full: string;
  price: number;
  images: string[];
};

type Props = {
  setSelectedService: (service: Service) => void;
};

const ServiceDetail = memo(
  ({ s, onSelect }: { s: Service; onSelect: (s: Service) => void }) => {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">

        <div className="w-full h-[150px] sm:h-[180px] overflow-hidden">
          <img
            src={s.images?.[0]}
            className="w-full h-full object-cover"
          />
        </div>

        {s.images?.length > 1 && (
          <div className="flex gap-2 p-3 overflow-x-auto no-scrollbar">
            {s.images.map((img, i) => (
              <img
                key={i}
                src={img}
                className="w-14 h-10 sm:w-16 sm:h-12 object-cover rounded-md"
              />
            ))}
          </div>
        )}

        <div className="p-4 sm:p-5">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900">
            {s.title}
          </h2>

          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            {s.full}
          </p>

          <div className="flex items-center justify-between mt-4 sm:mt-6">
            <div className="text-sm sm:text-lg font-semibold">
              ${s.price}
            </div>

            <button
              onClick={() => onSelect(s)}
              className="bg-[#2F7FB5] text-white text-xs sm:text-sm px-4 py-2 rounded-xl"
            >
              Select Service
            </button>
          </div>
        </div>
      </div>
    );
  }
);

function ServicesSection({ setSelectedService }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const services: Service[] = useMemo(
    () => [
      {
        title: "Corporate Law",
        short: "Mergers, compliance & governance",
        full: "We provide end-to-end corporate legal solutions.",
        price: 150,
        images: [
          "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",
        ],
      },
      {
        title: "Family Law",
        short: "Divorce, custody & settlements",
        full: "Handling sensitive family matters.",
        price: 120,
        images: [
          "https://images.unsplash.com/photo-1528747045269-390fe33c19a3",
        ],
      },
    ],
    []
  );

  const handleSelectService = useCallback(
    (service: Service) => setSelectedService(service),
    [setSelectedService]
  );

  if (activeIndex === null) {
    return (
      <div className="flex flex-col gap-3">
        {services.map((s, i) => (
          <div
            key={i}
            onClick={() => setActiveIndex(i)}
            className="flex items-center gap-3 p-2 sm:p-3 border rounded-xl cursor-pointer"
          >
            <img
              src={s.images?.[0]}
              className="w-12 h-12 sm:w-14 sm:h-14 object-cover rounded-lg"
            />

            <div className="flex-1">
              <h4 className="text-xs sm:text-sm font-semibold">
                {s.title}
              </h4>
              <p className="text-[10px] sm:text-xs text-gray-500">
                {s.short}
              </p>
            </div>

            <div className="text-xs sm:text-sm font-semibold">
              ${s.price}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <button onClick={() => setActiveIndex(null)} className="text-sm">
        ← Back
      </button>

      <ServiceDetail
        s={services[activeIndex]}
        onSelect={handleSelectService}
      />
    </div>
  );
}

export default memo(ServicesSection);