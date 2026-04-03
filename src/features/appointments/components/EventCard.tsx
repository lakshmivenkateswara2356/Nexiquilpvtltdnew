import { Event } from "../types/types";

export default function EventCard({ event }: { event: Event }) {
  return (
    <div className="flex bg-white rounded-[18px] shadow-md p-4 items-center gap-4 w-[120%]">

      {/* Content */}
      <div className="flex-1">

        <span className="text-[11px] px-2 py-[3px] bg-blue-100 text-blue-500 rounded-full">
          {event.category}
        </span>

        <h3 className="mt-2 font-semibold text-[15px] text-gray-800">
          {event.title}
        </h3>

        <p className="text-[13px] text-gray-500">{event.location}</p>

        <p className="text-[13px] text-gray-500">
          No. of tickets - {event.tickets}
        </p>

        <p className="mt-2 text-[20px] font-bold">
          ₹{event.price}
        </p>
      </div>

      {/* Images */}
      <div className="flex gap-2">
        {event.images.slice(0, 2).map((img, i) => (
          <img
            key={i}
            src={img}
            className="w-[78px] h-[78px] rounded-xl object-cover"
          />
        ))}
      </div>
    </div>
  );
}