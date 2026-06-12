import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { verifyOtp } from "../../auth/services/authApi";
import { useAuth } from "../../../core/Context/AuthContext";

export default function OtpVerify() {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const { login } = useAuth();

  const handleVerifyOtp = async () => {
    try {
      const phone =
        localStorage.getItem("phone") || "";

      if (!phone) {
        alert("Phone number not found");
        return;
      }

      if (!otp.trim()) {
        alert("Please enter OTP");
        return;
      }

      setLoading(true);

      const response: any =
        await verifyOtp(phone, otp);

      await login({
        token: response.token,
        refreshToken:
          response.refreshToken,
        roles: response.roles,
      });

      localStorage.removeItem("phone");

      alert("Login Successful");

      navigate("/dashboard");
    } catch (error: any) {
      console.error(error);

      alert(
        error?.response?.data?.message ||
          error?.message ||
          "Invalid or Expired OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      handleVerifyOtp();
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-gray-600">
        Enter the OTP sent to your phone
      </p>

      <input
        type="text"
        value={otp}
        maxLength={6}
        onChange={(e) =>
          setOtp(e.target.value)
        }
        onKeyDown={handleKeyDown}
        placeholder="Enter OTP"
        className="w-full p-3 rounded-lg bg-gray-100 outline-none"
      />

      <button
        onClick={handleVerifyOtp}
        disabled={loading}
        className="w-full bg-[#2D9CDB] text-white py-3 rounded-lg disabled:opacity-50"
      >
        {loading
          ? "Verifying..."
          : "Verify OTP"}
      </button>
    </div>
  );
}