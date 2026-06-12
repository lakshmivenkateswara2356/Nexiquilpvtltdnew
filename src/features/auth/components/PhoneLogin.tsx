import { useState } from "react";
import { requestOtp } from "../../../core/api/authapi";

export default function PhoneLogin({ setScreen }: any) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleOtp = async () => {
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

      const response = await requestOtp(phone);

      console.log(response);

      localStorage.setItem("phone", phone);

      // identify login otp flow
      localStorage.setItem(
        "otpType",
        "login"
      );

      alert(
        response?.message ||
          "OTP sent successfully"
      );

      setScreen("otp");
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

  return (
    <div className="space-y-4">
      {/* PHONE */}
      <input
        placeholder="Enter your phone number"
        className="w-full p-2 text-[14px] rounded-lg bg-gray-100 outline-none"
        value={phone}
        onChange={(e) =>
          setPhone(e.target.value)
        }
      />

      {/* GET OTP */}
      <button
        onClick={handleOtp}
        disabled={loading}
        className="w-full bg-[#2D9CDB] text-white py-2 rounded-lg text-[14px] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading
          ? "Sending OTP..."
          : "Get OTP"}
      </button>

      <p className="text-center text-sm text-gray-500">
        Or Sign In with
      </p>

      <div className="flex gap-4">
        <button
          onClick={() => setScreen("email")}
          className="flex-1 border py-2 rounded-lg bg-white text-[14px]"
        >
          Email
        </button>
      </div>

      <p className="text-center text-sm">
        Don’t have an account?
        <span
          onClick={() =>
            setScreen("register")
          }
          className="text-red-500 cursor-pointer ml-1"
        >
          Sign Up
        </span>
      </p>
    </div>
  );
}