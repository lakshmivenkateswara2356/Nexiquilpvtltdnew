import { Video, Phone, MapPin } from "lucide-react";

interface MeetingTypeProps {
  meetingType: string;
  setMeetingType: (type: string) => void;
  serviceModes?: string[];
}

export default function MeetingType({
  meetingType,
  setMeetingType,
  serviceModes = [],
}: MeetingTypeProps) {
  const modeConfig = {
    IN_PERSON: {
      label: "In-person",
      sub: "Visit Location",
      icon: <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />,
    },

    VIRTUAL: {
      label: "Virtual",
      sub: "Online Meeting",
      icon: <Video className="w-4 h-4 sm:w-5 sm:h-5" />,
    },

    PHONE_CALL: {
      label: "Phone Call",
      sub: "Direct Call",
      icon: <Phone className="w-4 h-4 sm:w-5 sm:h-5" />,
    },
  };

  const options = serviceModes
    .map((mode) =>
      mode?.replace(/\s+/g, "_").toUpperCase()
    )
    .filter(
      (mode) =>
        mode &&
        modeConfig[
          mode as keyof typeof modeConfig
        ]
    )
    .map((mode) => ({
      value: mode,
      ...modeConfig[
        mode as keyof typeof modeConfig
      ],
    }));

  console.log(
    "Meeting Type Options:",
    options
  );

  if (options.length === 0) {
    return null;
  }

  return (
    <div
      className="
        bg-white
        rounded-2xl sm:rounded-3xl
        p-4 sm:p-6
        border border-white/60
        shadow-[0_20px_60px_rgba(15,23,42,0.12)]
        hover:shadow-[0_25px_70px_rgba(15,23,42,0.16)]
        transition-all
      "
    >
      <h3 className="text-xs sm:text-sm font-semibold text-gray-700 mb-4 sm:mb-5">
        Choose Meeting Format
      </h3>

      <div className="grid grid-cols-1 sm:flex gap-3 sm:gap-4">
        {options.map((item) => {
          const isActive =
            meetingType
              ?.replace(/\s+/g, "_")
              .toUpperCase() === item.value;

          return (
            <div
              key={item.value}
              onClick={() =>
                setMeetingType(item.value)
              }
              className={`
                flex-1
                rounded-2xl sm:rounded-[40px]
                p-3 sm:p-5
                cursor-pointer
                transition-all duration-200

                ${
                  isActive
                    ? "bg-[#2F7FB5] text-white shadow-md"
                    : "bg-[#F1F1F1] text-gray-700"
                }
              `}
            >
              <div
                className={`mb-2 sm:mb-4 ${
                  isActive
                    ? "text-white"
                    : "text-[#006397]"
                }`}
              >
                {item.icon}
              </div>

              <p className="text-xs sm:text-sm font-semibold">
                {item.label}
              </p>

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