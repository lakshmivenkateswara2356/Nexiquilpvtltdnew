import { Video, Phone, MapPin } from "lucide-react";

export default function MeetingType({
  meetingType,
  setMeetingType,
}: any) {
  const options = [
    {
      label: "In-person",
      sub: "Banjara Hills, Hyd",
      icon: <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />,
    },
    {
      label: "Virtual",
      sub: "Secure Zoom",
      icon: <Video className="w-4 h-4 sm:w-5 sm:h-5" />,
    },
    {
      label: "Phone Call",
      sub: "Direct Line",
      icon: <Phone className="w-4 h-4 sm:w-5 sm:h-5" />,
    },
  ];

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm border border-gray-200 border
    border-white/60

    shadow-[0_20px_60px_rgba(15,23,42,0.12)]

    hover:shadow-[0_25px_70px_rgba(15,23,42,0.16)]

    transition-all">

      {/* Title */}
      <h3 className="text-xs sm:text-sm font-semibold text-gray-700 mb-4 sm:mb-5">
        Choose Meeting Format
      </h3>

      {/* Cards */}
      <div className="
        grid grid-cols-1 sm:flex 
        gap-3 sm:gap-4
      ">
        {options.map((item) => {
          const isActive = meetingType === item.label;

          return (
            <div
              key={item.label}
              onClick={() => setMeetingType(item.label)}
              className={`
                flex-1 
                rounded-2xl sm:rounded-[40px] 
                p-3 sm:p-5 
                cursor-pointer transition-all duration-200
                
                ${
                  isActive
                    ? "bg-[#2F7FB5] text-white shadow-md"
                    : "bg-[#F1F1F1] text-gray-700"
                }
              `}
            >
              {/* Icon */}
              <div
                className={`mb-2 sm:mb-4 ${
                  isActive ? "text-white" : "text-[#006397]"
                }`}
              >
                {item.icon}
              </div>

              {/* Title */}
              <p className="text-xs sm:text-sm font-semibold">
                {item.label}
              </p>

              {/* Subtitle */}
              <p
                className={`
                  text-[10px] sm:text-xs mt-1
                  ${
                    isActive
                      ? "text-white/80"
                      : "text-gray-400"
                  }
                `}
              >
                {item.sub}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}