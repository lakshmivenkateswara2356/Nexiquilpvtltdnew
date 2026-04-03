import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import Chillcomimg from "../../../Assets/Appointment/chillcomp.png";

export default function EventsHero() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <section className="relative w-full h-[520px] md:h-[560px] lg:h-[700px] overflow-hidden">

      {/* BACKGROUND IMAGE */}
      <img
        src={Chillcomimg}
        alt="Events"
        className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform duration-[5000ms] ease-out hover:scale-110"
        loading="eager"
      />

      {/* DARK GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

      {/* CONTENT */}
      <div className="relative z-10 h-full flex items-center px-5 md:px-16">

        {/* GLASS CARD */}
        <div
          className={`
          w-full max-w-[500px]
          rounded-2xl
          px-5 py-8 md:px-8 md:py-10 lg:px-10 lg:py-14
          backdrop-blur-2xl
          border border-white/20
          shadow-[0_20px_60px_rgba(0,0,0,0.45)]
          transition-all duration-700 ease-out
          bg-gradient-to-b from-[#2A88BF]/30 to-black/40
          ${animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        `}
        >

          {/* TITLE */}
          <h1 className="text-white font-semibold leading-[1.15]
            text-[28px] md:text-[42px] lg:text-[50px]">
            Live The Buzz. <br />
            Join The Hive
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-4 text-white/80 text-sm md:text-[18px] leading-relaxed max-w-[420px]">
            Stay in the loop with the latest events,
            launches, and live experiences around you.
          </p>

          {/* BUTTON */}
          <button
            className="
              mt-6 flex items-center justify-between
              w-full md:w-[300px]
              px-5 py-3
              rounded-[17px]
              text-sm font-medium text-black
              border-b-4 border-[#2A88BF]
              bg-white
              relative overflow-hidden
              shadow-[0_10px_25px_rgba(42,136,191,0.4)]
              transition-all duration-300
              hover:scale-[1.05]
              hover:shadow-[0_14px_35px_rgba(42,136,191,0.6)]
              active:scale-[0.96]
            "
          >

            <span className="z-10">Find Events Near You</span>

            <ArrowRight size={16} className="z-10" />

            {/* BOTTOM LIGHT */}
            <span className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-70" />

          </button>

        </div>
      </div>
    </section>
  );
}