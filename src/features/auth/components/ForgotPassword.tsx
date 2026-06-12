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
      if (!phone.trim()) {
        alert("Please enter phone number");
        return;
      }

      if (!/^\d{10}$/.test(phone)) {
        alert(
          "Please enter a valid 10 digit phone number"
        );
        return;
      }

      setLoading(true);

      const response =
        await forgotPasswordRequest(phone);

      localStorage.setItem(
        "resetPhone",
        phone
      );

      localStorage.setItem(
        "resetRequestId",
        response?.requestId || ""
      );

      alert(
        response?.message ||
          "OTP sent successfully"
      );

      setScreen("resetPassword");
    } catch (error: any) {
      console.error(error);

      alert(
        error?.response?.data?.message ||
          error?.message ||
          "Failed to send OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      sendOtp();
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">
        Enter your registered phone number
        to receive a password reset OTP.
      </p>

      <input
        type="tel"
        placeholder="Enter phone number"
        value={phone}
        onChange={(e) =>
          setPhone(e.target.value)
        }
        onKeyDown={handleKeyDown}
        className="w-full p-3 rounded-lg bg-gray-100 outline-none"
      />

      <button
        onClick={sendOtp}
        disabled={loading}
        className="w-full bg-[#2D9CDB] text-white py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading
          ? "Sending OTP..."
          : "Send OTP"}
      </button>

      <button
        onClick={() =>
          setScreen("email")
        }
        className="w-full border py-3 rounded-lg hover:bg-gray-50"
      >
        Back To Login
      </button>
    </div>
  );
}