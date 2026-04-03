import { memo } from "react";
import { useNavigate } from "react-router-dom";

/* ================= TYPES (BACKEND READY) ================= */
export interface Business {
  id: number;
  title: string;
  location: string;
  price: number;
  tag: string;
  serviceType: string;
  rating?: number;
  images: string[];
}

/* ================= COMPONENT ================= */
const PromotedBusinessCard = memo(({ business }: { business: Business }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white flex justify-between rounded-2xl p-3 shadow-sm hover:shadow-md transition">
      
      {/* LEFT CONTENT (STATIC INFO) */}
      <div>
        <span className="text-[10px] bg-black text-white px-2 py-1 rounded-full">
          {business.tag}
        </span>

        <h3 className="mt-0 text-[22px] font-[400] text-gray-800">
          {business.title}
        </h3>

        <p className="text-[13px] text-gray-500 -mt-[2px]">
          {business.location}
        </p>

        <p className="text-[10px]">Starting from</p>

        <p className="mt-0 text-2xl font-bold text-gray-900">
          ₹{business.price}
        </p>
      </div>

      {/* RIGHT → IMAGES (CLICKABLE) */}
      <div className="flex gap-2">
        {business.images.map((img, i) => (
          <div
            key={i}
            onClick={() =>
              navigate("/Business", {
                state: { business, selectedImage: i },
              })
            }
            className="relative w-20 h-[130px] rounded-xl overflow-hidden cursor-pointer group
            transition-all duration-500 ease-out
            hover:shadow-[0_0_40px_rgba(59,130,246,0.9)]"
          >
            {/* IMAGE */}
            <img
              src={img}
              className="w-full h-full object-cover group-hover:scale-105 transition"
            />

            {/* SERVICE TYPE */}
            <div className="absolute top-1 left-1 z-10">
              <span className="text-[8px] bg-black/70 text-white px-2 py-[2px] rounded-full">
                {business.serviceType}
              </span>
            </div>

            {/* VISIT */}
            <div className="absolute bottom-1 right-1 z-10">
              <div className="text-[8px] px-2 py-[2px] rounded-full bg-white/80 text-black group-hover:bg-black group-hover:text-white transition">
                Visit →
              </div>
            </div>

            {/* GRADIENT */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
        ))}
      </div>
    </div>
  );
});

export default PromotedBusinessCard;