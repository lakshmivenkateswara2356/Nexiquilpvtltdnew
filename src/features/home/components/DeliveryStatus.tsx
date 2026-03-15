import Delveryboyimg from "../../../Assets/Icons/deleveryboy.png";
import { useEffect, useState } from "react";

interface DeliveryData {
  arrivalTime: number;
  vehicle: string;
}

export default function DeliveryStatus() {
  const [data, setData] = useState<DeliveryData | null>(null);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const fetchDelivery = async () => {
      const dummyData = await new Promise<DeliveryData>((resolve) =>
        setTimeout(() => {
          resolve({
            arrivalTime: 5,
            vehicle: "bike",
          });
        }, 500)
      );

      setData(dummyData);
      setTimeLeft(dummyData.arrivalTime * 60);
    };

    fetchDelivery();
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  if (!data) return null;

  const totalSeconds = data.arrivalTime * 60;
  const progress = (1 - timeLeft / totalSeconds) * 360;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="fixed right-0 bottom-10 z-[999] pointer-events-none">

      {/* Border Progress */}
      <div
        className="relative rounded-2xl animate-borderRotate"
        style={{
          padding: "2px",
          background: `conic-gradient(#ff7a00 ${progress}deg, transparent ${progress}deg)`
        }}
      >

        {/* Glass Card */}
        <div
          className="pointer-events-auto rounded-2xl px-6 py-3 flex flex-col items-center
          bg-[#2A88BF]/20 backdrop-blur-2xl border border-white/20
          shadow-[0_20px_60px_rgba(0,0,0,0.25)] transition-all duration-500"
        >

          {/* Delivery Image with animation */}
          <img
            src={Delveryboyimg}
            alt="Delivery"
            className="w-14 h-14 object-contain animate-bikeMove"
          />

          {/* Time */}
          <div className="text-center text-white">
            <p className="text-xs text-white/70">Arriving in</p>

            <p className="text-lg font-bold tracking-wide">
              {minutes}:{seconds.toString().padStart(2, "0")}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}