"use client";

import { useMemo } from "react";

export default function ServiceUI({ setSelectedService }: any) {

  const services = useMemo(() => [
    {
      title: "Neural Sync",
      desc: "Deep biometric integration aligning cognitive peaks.",
      price: 240,
      image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769",
    },
    {
      title: "Temporal Archiving",
      desc: "Secure immutable storage for digital legacy.",
      price: 85,
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",
    },
    {
      title: "Temporal Archiving",
      desc: "Secure immutable storage for digital legacy.",
      price: 85,
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",
    },
  ], []);

  /* ================= SINGLE SERVICE ================= */
  if (services.length === 1) {
    const s = services[0];

    return (
      <div className="bg-white rounded-2xl overflow-hidden shadow">

        <img
          src={s.image}
          className="w-full h-[180px] object-cover"
        />

        <div className="p-4">
          <p className="text-[10px] bg-gray-200 inline px-2 py-1 rounded">
            PREMIUM FLOW
          </p>

          <h2 className="text-lg font-semibold mt-2">
            {s.title}
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            {s.desc}
          </p>

          <div className="flex justify-between items-center mt-4">
            <span className="text-lg font-bold">
              ${s.price}
            </span>

            <button
              onClick={() => setSelectedService(s)}
              className="bg-black text-white px-4 py-2 rounded-full text-xs"
            >
              Select Service
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ================= MULTIPLE SERVICES ================= */
  return (
    <div className="space-y-3 ">

      {services.map((s, i) => (
        <div
          key={i}
          className="flex items-center  justify-between  border rounded-xl p-3"
        >
          <div className="flex gap-3 items-center">
            <img
              src={s.image}
              className="w-14 h-14 rounded-lg object-cover"
            />

            <div>
              <h4 className="text-sm font-semibold">{s.title}</h4>
              <p className="text-xs text-gray-500">{s.desc}</p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-sm font-semibold">${s.price}</p>

            <button
              onClick={() => setSelectedService(s)}
              className="bg-black text-white text-[10px] px-3 py-1 rounded-full mt-1"
            >
              Select
            </button>
          </div>
        </div>
      ))}

    </div>
  );
}