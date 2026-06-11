import { useState } from "react";
import { forgotPasswordRequest } from "../../../core/api/authapi";

export default function ForgotPassword({
  setScreen,
}: {
  setScreen: (screen: string) => void;
}) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const sendOtp = async () => {
    try {
      if (!phone) {
        alert("Please enter phone number");
        return;
      }

      if (phone.length !== 10) {
        alert("Please enter a valid 10 digit phone number");
        return;
      }

      setLoading(true);

      await forgotPasswordRequest(phone);

      alert("OTP sent successfully");

      // save phone for next screen
      localStorage.setItem("resetPhone", phone);

      setScreen("resetPassword");
    } catch (error: any) {
      alert(
        error?.response?.data?.message ||
          "Failed to send OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">
        Enter your registered phone number to receive a password reset OTP.
      </p>

      <input
        type="tel"
        placeholder="Enter phone number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="w-full p-3 rounded-lg bg-gray-100 outline-none"
      />

      <button
        onClick={sendOtp}
        disabled={loading}
        className="w-full bg-[#2D9CDB] text-white py-3 rounded-lg disabled:opacity-50"
      >
        {loading ? "Sending OTP..." : "Send OTP"}
      </button>

      <button
        onClick={() => setScreen("email")}
        className="w-full border py-3 rounded-lg"
      >
        Back To Login
      </button>
    </div>
  );
}