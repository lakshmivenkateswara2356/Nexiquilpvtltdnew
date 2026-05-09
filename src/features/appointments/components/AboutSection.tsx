"use client";

import { useState } from "react";
import ServiceUI from "./servicesui";

export default function AboutSection({
  selectedService,
  setSelectedService,
}: any) {
  const [activeTab, setActiveTab] = useState("about");
  const [showPortfolio, setShowPortfolio] = useState(false);

  /* ================= DUMMY API DATA ================= */
  const data = {
    services: [
      {
        title: "Corporate Law",
        short: "Mergers, compliance & governance",
        full: "We provide end-to-end corporate legal solutions.",
      },
    ],

    photos: [
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",
      "https://images.unsplash.com/photo-1521791136064-7986c2920216",
    ],

    portfolio: [
      "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    ],

    location: {
      address: "Banjara Hills, Hyderabad",
      lat: 17.4126,
      lng: 78.4482,
    },

    /* 🔥 NEW: CONTACT (API READY) */
    contact: {
      phone: "+91 9876543210",
      email: "contact@business.com",
      whatsapp: "+919876543210",
    },
  };

  const tabs = [
    { key: "about", label: "ABOUT US" },
    { key: "services", label: "OUR SERVICES" },
    { key: "location", label: "PHOTOS & LOCATION" },
  ];

  return (
    <div>
      <div className="bg-white rounded-[40px] border border-gray-200 shadow-sm">

        {/* Tabs */}
        <div className="flex gap-4 bg-[#2A88BF] font-bold p-3 rounded-t-[28px] text-white text-xs sm:text-sm">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key);
                setShowPortfolio(false);
              }}
              className={`${
                activeTab === tab.key ? "text-black" : "text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ================= ABOUT ================= */}
        {activeTab === "about" && (
          <div className="p-4">
            {showPortfolio ? (
              <div className="space-y-4">
                <button onClick={() => setShowPortfolio(false)}>← Back</button>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {data.portfolio.map((img, i) => (
                    <img key={i} src={img} className="h-28 w-full rounded-lg object-cover" />
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">The Luminous Beta</h3>

                <p className="text-sm text-gray-500">
                  Sia’s work centers on the philosophy that digital spaces should breathe.
                </p>

                <button
                  onClick={() => setShowPortfolio(true)}
                  className="bg-black text-white px-4 py-2 rounded-full text-xs"
                >
                  View Portfolio
                </button>
              </div>
            )}
          </div>
        )}

        {/* ================= SERVICES ================= */}
        {activeTab === "services" && (
          <ServiceUI
            services={data.services}
            selectedService={selectedService}
            setSelectedService={setSelectedService}
          />
        )}

        {/* ================= LOCATION ================= */}
        {activeTab === "location" && (
          <div className="p-4 space-y-6">

            {/* Photos */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {data.photos.map((img, i) => (
                <img key={i} src={img} className="h-24 w-full rounded-lg object-cover" />
              ))}
            </div>

            {/* Map + Contact */}
            <div className="bg-[#f7f9fb] rounded-2xl p-4 flex flex-col lg:flex-row gap-4">

              {/* MAP */}
              <div className="flex-1 h-[200px] relative rounded-xl overflow-hidden">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://maps.google.com/maps?q=${data.location.lat},${data.location.lng}&z=15&output=embed`}
                ></iframe>
              </div>

              {/* 🔥 CONTACT (DYNAMIC) */}
              <div className="w-full lg:w-[260px] space-y-3">

                <p className="font-semibold text-gray-800">
                  {data.location.address}
                </p>

                <div className="border-t pt-3 text-sm text-gray-600 space-y-2">

                  {/* PHONE */}
                  <p>📞 {data.contact.phone || "Not Available"}</p>

                  {/* EMAIL */}
                  <p>✉️ {data.contact.email || "Not Available"}</p>

                  {/* WHATSAPP */}
                  {data.contact.whatsapp && (
                    <a
                      href={`https://wa.me/${data.contact.whatsapp}`}
                      target="_blank"
                      className="text-green-600 text-sm"
                    >
                      💬 Chat on WhatsApp
                    </a>
                  )}

                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}