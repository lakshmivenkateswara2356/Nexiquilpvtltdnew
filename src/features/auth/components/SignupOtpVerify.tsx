import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { verifySignupOtp } from "../../../core/api/authapi";
import { useAuth } from "../../../core/Context/AuthContext";

export default function SignupOtpVerify({
  setScreen,
}: {
  setScreen: (screen: string) => void;
}) {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const { login } = useAuth();

  const phone =
    localStorage.getItem("signupPhone") || "";

  const handleVerifyOtp = async () => {
    try {
      if (!phone) {
        alert(
          "Phone number not found. Please register again."
        );
        return;
      }

      if (!otp.trim()) {
        alert("Please enter OTP");
        return;
      }

      if (otp.length < 4) {
        alert("Please enter valid OTP");
        return;
      }

      setLoading(true);

      const response: any =
        await verifySignupOtp(phone, otp);

      await login({
        token: response.token,
        refreshToken:
          response.refreshToken,
        roles: response.roles,
      });

      localStorage.removeItem(
        "signupPhone"
      );

      alert(
        "Phone verified successfully"
      );

      navigate("/dashboard");
    } catch (error: any) {
      console.error(error);

      alert(
        error?.response?.data?.message ||
          error?.message ||
          "Invalid or expired OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">
        Enter the OTP sent to your phone
      </p>

      <input
        type="text"
        value={phone}
        readOnly
        className="w-full p-2 rounded-lg bg-gray-100 text-gray-500"
      />

      <input
        type="text"
        placeholder="Enter OTP"
        value={otp}
        maxLength={6}
        onChange={(e) =>
          setOtp(
            e.target.value.replace(/\D/g, "")
          )
        }
        className="w-full p-3 rounded-lg bg-gray-100 outline-none"
      />

      <button
        onClick={handleVerifyOtp}
        disabled={loading}
        className="w-full bg-[#2D9CDB] text-white py-3 rounded-lg disabled:opacity-50"
      >
        {loading
          ? "Verifying..."
          : "Verify Phone"}
      </button>

      <button
        onClick={() =>
          setScreen("register")
        }
        className="w-full border py-3 rounded-lg"
      >
        Back To Register
      </button>
    </div>
  );
}