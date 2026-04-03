export default function TimeSlots({
  slots,
  selectedSlot,
  setSelectedSlot,
}: any) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {slots.map((slot: any) => (
        <button
          key={slot.time}
          disabled={!slot.available}
          onClick={() => setSelectedSlot(slot.time)}
          className={`py-3 rounded-xl border text-sm font-medium transition

          ${
            selectedSlot === slot.time
              ? "bg-[#2F7FB5] text-white border-[#2F7FB5] shadow"
              : slot.available
              ? "bg-white hover:bg-blue-50 border-gray-200"
              : "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200"
          }
          `}
        >
          {slot.time}
        </button>
      ))}
    </div>
  );
}