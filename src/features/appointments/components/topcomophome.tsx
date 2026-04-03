export default function ExploreServicesHeader() {
  return (
    <section className="w-full py-6 md:py-9 px-6 md:px-16 relative">

      {/* 🔵 LEFT VERTICAL LINE + DOT */}
      <div className="absolute left-6 md:left-10 top-0 md:top-[-5px] flex flex-col items-center">
        <div className="w-[2px] h-[120px] md:h-[170px] bg-[#2A88BF]" />
        <div className="w-3 h-3 rounded-full bg-[#2A88BF]" />
      </div>

      {/* 🔥 MAIN CONTENT */}
      <div className="flex flex-col md:flex-row items-center md:items-center md:justify-between gap-6 text-center md:text-left">

        {/* ✅ TITLE */}
        <div className="pl-6 md:pl-12">
          <h2 className="text-[#4A4A4A] font-semibold leading-tight
                         text-[26px] md:text-[40px]">
            Choose How You Want <br />
            To Eat Today
          </h2>
        </div>

        {/* ✅ CENTER DIVIDER (desktop only) */}
        <div className="hidden md:block w-[2px] h-[70px] bg-gray-300" />

        {/* ✅ DESCRIPTION */}
        <div className="max-w-[520px]">
          <p className="text-[#555] text-[14px] md:text-[16px] leading-relaxed">
            CALOR’YE HIVE is a unified lifestyle platform combining{" "}
            <span className="text-[#2A88BF] font-medium">
              NUTRITION, STYLE, and EXPERIENCES.
            </span>
          </p>
        </div>

      </div>
    </section>
  );
}