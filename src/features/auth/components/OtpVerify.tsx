import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { verifyOtp } from "../../auth/services/authApi";
import { useAuth } from "../../../core/Context/AuthContext";

export default function OtpVerify() {
  const [otp, setOtp] = useState("");

  const navigate = useNavigate();

  const { login } = useAuth();

  const handleVerifyOtp = async () => {
    try {
      const phone =
        localStorage.getItem("phone") || "";

      const response: any =
        await verifyOtp(phone, otp);

      await login({
        token: response.token,
        refreshToken:
          response.refreshToken,
        roles: response.roles,
      });

      console.log(
        "Login Successful"
      );

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Invalid OTP");
    }
  };

  return (
    <div>
      <p className="mb-4 text-gray-600">
        Enter your OTP
      </p>

      <input
        value={otp}
        onChange={(e) =>
          setOtp(e.target.value)
        }
        placeholder="Enter OTP"
        className="w-full p-3 rounded-lg bg-gray-100 mb-4"
      />

      <button
        onClick={handleVerifyOtp}
        className="w-full bg-[#2D9CDB] text-white py-3 rounded-lg"
      >
        Submit
      </button>
    </div>
  );
}