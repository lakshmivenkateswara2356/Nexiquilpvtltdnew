import { Service } from "../services/service";
import { Star } from "lucide-react";

export default function ServiceCard({ data }: { data: Service }) {
  return (
    <div className="relative rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition group cursor-pointer">

      {/* IMAGE */}
      <img
        src={data.image}
        className="w-full h-[230px] object-cover group-hover:scale-105 transition duration-500"
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/40" />

      {/* CONTENT */}
      <div className="absolute inset-0 p-4 flex flex-col justify-between text-white">

        {/* TOP */}
        <div>
          <span className="text-[11px] bg-white/20 px-2 py-1 rounded-full">
            {data.category}
          </span>

          <h2 className="mt-2 text-2xl font-bold leading-tight">
            {data.title}
          </h2>
        </div>

        {/* BOTTOM */}
        <div className="flex items-end justify-between">

          <div>
            <p className="text-sm font-medium">{data.name}</p>
            <p className="text-xs opacity-70">{data.location}</p>

            <div className="flex items-center gap-1 mt-1">
              <Star size={12} />
              <span className="text-xs">{data.rating}</span>
            </div>
          </div>

          <p className="text-xl font-bold">₹{data.price}</p>
        </div>
      </div>
    </div>
  );
}