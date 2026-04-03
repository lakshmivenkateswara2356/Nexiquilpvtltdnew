import { useState } from "react";
import ServiceUI from "./servicesui";

export default function AboutSection({
  selectedService,
  setSelectedService,
}: any) {
  const [activeTab, setActiveTab] = useState("about");

  const data = {
    services: [
      {
        title: "Corporate Law",
        short: "Mergers, compliance & governance",
        full: "We provide end-to-end corporate legal solutions including mergers & acquisitions, regulatory compliance, corporate structuring, and governance frameworks tailored to businesses of all sizes.",
      },
      {
        title: "Family Law",
        short: "Divorce, custody & settlements",
        full: "Handling sensitive family matters including divorce, alimony, child custody, and dispute resolution with a client-first empathetic approach.",
      },
      {
        title: "Criminal Defense",
        short: "Litigation & legal protection",
        full: "Expert representation in criminal cases, white-collar crimes, and civil liberties protection with strategic defense planning.",
      },
      {
        title: "IP Law",
        short: "Patents & trademarks",
        full: "Protect your intellectual property with our patent filing, trademark registration, and IP litigation services.",
      },
    ],
    photos: [
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",
      "https://images.unsplash.com/photo-1521791136064-7986c2920216",
      "https://images.unsplash.com/photo-1528747045269-390fe33c19a3",
    ],
    location: {
      address: "Banjara Hills, Hyderabad",
      lat: 17.4126,
      lng: 78.4482,
    },
  };

  const tabs = [
    { key: "about", label: "ABOUT US" },
    { key: "services", label: "CORE SERVICES" },
    { key: "location", label: "PHOTOS & LOCATION" },
  ];

  return (
    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-4 sm:p-6">

      {/* Tabs */}
      <div className="flex gap-4 sm:gap-8 overflow-x-auto no-scrollbar border-b border-gray-100 mb-6 relative">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`text-[10px] sm:text-xs whitespace-nowrap pb-3 transition relative
              ${activeTab === tab.key ? "text-black font-semibold" : "text-gray-400"}
            `}
          >
            {tab.label}
            {activeTab === tab.key && (
              <span className="absolute left-0 -bottom-[1px] w-full h-[3px] bg-[#006397] rounded-full"></span>
            )}
          </button>
        ))}
      </div>

      {/* ABOUT */}
      {activeTab === "about" && (
        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800">
            The Luminous Beta
          </h3>

          <p className="text-xs sm:text-sm text-gray-500 w-full sm:w-[570px] leading-relaxed">
            Sia’s work centers on the philosophy that digital spaces should breathe.
          </p>

          <p className="text-xs sm:text-sm text-gray-500 w-full sm:w-[570px] leading-relaxed">
            At Chronos, she leads the visual trajectory of our Digital Atmosphere.
          </p>

          <button className="bg-black text-white text-xs px-4 py-2 rounded-full">
            View Portfolio
          </button>
        </div>
      )}

      {/* SERVICES */}
      {activeTab === "services" && (
        <ServiceUI
          services={data.services}
          selectedService={selectedService}
          setSelectedService={setSelectedService}
        />
      )}

      {/* LOCATION */}
      {activeTab === "location" && (
        <div className="space-y-6">

          {/* Photos */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3">
            {data.photos.map((img, i) => (
              <img
                key={i}
                src={img}
                className="w-full h-20 sm:h-24 object-cover rounded-lg"
              />
            ))}
          </div>

          {/* Map + Info */}
          <div className="bg-[#f7f9fb] rounded-2xl sm:rounded-3xl p-3 sm:p-6 flex flex-col lg:flex-row gap-4 sm:gap-6">

            <div className="flex-1 bg-[#dfe6eb] rounded-2xl relative h-[180px] sm:h-[200px]">
              <iframe
                className="absolute inset-0 w-full h-full rounded-2xl"
                loading="lazy"
                src={`https://maps.google.com/maps?q=${data.location.lat},${data.location.lng}&z=15&output=embed`}
              ></iframe>

              <div className="absolute bottom-3 left-3 right-3 bg-white rounded-xl px-3 py-2 flex justify-between items-center shadow-sm">
                <p className="text-[10px] sm:text-xs font-medium text-gray-700">
                  {data.location.address}
                </p>

                <a
                  href={`https://www.google.com/maps?q=${data.location.lat},${data.location.lng}`}
                  target="_blank"
                  className="text-[10px] sm:text-xs bg-[#2f80ed] text-white px-2 py-1 rounded-md"
                >
                  Directions
                </a>
              </div>
            </div>

            <div className="w-full lg:w-[260px] space-y-3 sm:space-y-4">
              <p className="text-sm font-semibold text-gray-800">
                {data.location.address}
              </p>

              <div className="border-t pt-3 text-xs sm:text-sm text-gray-600">
                <p>📞 +91 40 2345 6789</p>
                <p>✉️ contact@thejurist.legal</p>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}