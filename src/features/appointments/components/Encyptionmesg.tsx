import { ShieldCheck } from "lucide-react";

export default function SecurityBanner() {
  return (
    <div className="w-full flex justify-center">
      <div
        className="
          flex items-center gap-4
          px-6 py-4
          rounded-2xl
          bg-[#E9EEF2]
          border border-[#D3DEE6]
           w-full
        "
      >
        {/* Icon */}
        <div className="flex items-center justify-center">
          <ShieldCheck className="w-6 h-6 text-[#2F6F91] stroke-[2]" />
        </div>

        {/* Text */}
        <p className="text-[10px] text-[#3E4C59]">
          Your legal data is protected by{" "}
          <span className="text-[#2F6F91] font-medium">
            bank-grade encryption.
          </span>
        </p>
      </div>
    </div>
  );
}