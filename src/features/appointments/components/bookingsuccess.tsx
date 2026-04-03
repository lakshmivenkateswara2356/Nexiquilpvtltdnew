import { useNavigate } from "react-router-dom";
import Encryptionmsg from "../../appointments/components/Encyptionmesg";
import Calander from "../../../Assets/Appointment/calandewr.png";
import Location from "../../../Assets/Appointment/loction.png";

export default function BookingPanel({
  selectedDate,
  selectedSlot,
  setSelectedSlot,
  meetingType,
  service,
  profile,
}: any) {
  const navigate = useNavigate();

  const slots = ["09:00 AM", "10:30 AM", "01:00 PM", "02:30 PM"];

  const meetingDetails: any = {
    "In-person": "Banjara Hills",
    "Virtual": "Secure Zoom",
    "Phone Call": "Direct Line",
  };

  const formatDate = (date: Date | null) => {
    if (!date) return "--";
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });
  };

  const handleConfirm = () => {
    if (!selectedDate || !selectedSlot || !service) return;

    const payload = {
      service,
      profile,
      booking: {
        date: selectedDate,
        slot: selectedSlot,
        meetingType,
      },
    };

    navigate("/Payment-details", { state: payload });
  };

  const isReady = selectedDate && selectedSlot && service;

  return (
    <div className="w-full sm:w-[440px] bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-lg">

      <h3 className="text-[11px] sm:text-[12px] font-semibold mb-3">
        Available Slots
      </h3>

      {/* SLOTS */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-5 sm:mb-6">
        {slots.map((s) => (
          <button
            key={s}
            onClick={() => setSelectedSlot(s)}
            className={`
              h-9 sm:h-11 
              rounded-lg sm:rounded-xl 
              border text-[11px] sm:text-[12px] font-medium
              ${
                selectedSlot === s
                  ? "bg-[#2F7FB5] text-white border-[#2F7FB5]"
                  : "bg-white border-gray-200"
              }
            `}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="w-full h-[1px] bg-gray-200" />

      {/* SUMMARY */}
      <div className="p-2 sm:p-3">

        <div className="text-[11px] sm:text-[12px] py-2">
          SUMMARY
        </div>

        {/* SERVICE */}
        <p className="text-[11px] sm:text-[12px] font-semibold text-gray-600">
          SERVICE
        </p>

        <p className="font-semibold text-[13px] sm:text-[14px]">
          {service?.title || "Select a service"}
        </p>

        {/* DATE */}
        <div className="flex items-center gap-2 mt-2">
          <img src={Calander} className="w-3 h-3 sm:w-4 sm:h-4" />
          <p className="text-[11px] sm:text-[12px] font-semibold text-gray-600">
            DATE & TIME
          </p>
        </div>

        <p className="font-semibold text-[13px] sm:text-[14px]">
          {formatDate(selectedDate)} • {selectedSlot || "--"}
        </p>

        {/* MEETING */}
        <div className="flex items-center gap-2 mt-2">
          <img src={Location} className="w-3 h-3 sm:w-4 sm:h-4" />
          <p className="text-[11px] sm:text-[12px] font-semibold text-gray-600">
            MEETING
          </p>
        </div>

        <p className="font-semibold text-[13px] sm:text-[14px]">
          {meetingType || "--"}
          {meetingType && (
            <span className="ml-1">
              • {meetingDetails[meetingType]}
            </span>
          )}
        </p>

        {/* BUTTON */}
        <button
          disabled={!isReady}
          onClick={handleConfirm}
          className={`
            w-full mt-3 sm:mt-4 
            h-10 sm:h-11 
            rounded-lg sm:rounded-xl 
            font-semibold text-sm
            ${
              isReady
                ? "bg-[#2F7FB5] text-white"
                : "bg-gray-300 text-gray-500"
            }
          `}
        >
          Confirm Appointment
        </button>
      </div>

      <Encryptionmsg />
    </div>
  );
}