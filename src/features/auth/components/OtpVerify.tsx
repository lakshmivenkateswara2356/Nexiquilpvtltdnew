import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { verifyOtp } from "../../auth/services/authApi";
import { useAuth } from "../../../core/Context/AuthContext";

interface Props {
  setScreen: (screen: string) => void;
}

export default function OtpVerify({
  setScreen: _setScreen,
}: Props) {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const [otpError, setOtpError] =
    useState("");

  const [serverError, setServerError] =
    useState("");

  const navigate = useNavigate();

  const { login } = useAuth();

  const handleVerifyOtp = async () => {
    try {
      setOtpError("");
      setServerError("");

      const phone =
        localStorage.getItem("phone") || "";

      if (!phone) {
        setServerError(
          "Phone number not found. Please login again."
        );
        return;
      }

      if (!otp.trim()) {
        setOtpError("Please enter OTP");
        return;
      }

      if (!/^\d{4,6}$/.test(otp)) {
        setOtpError(
          "Please enter a valid OTP"
        );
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

      navigate("/appointments");
    } catch (error: any) {
      console.error(
        "OTP Verification Error:",
        error
      );

      const status =
        error?.response?.status;

      const message =
        error?.response?.data?.message;

      switch (status) {
        case 400:
          setServerError(
            message ||
              "Please enter a valid OTP."
          );
          break;

        case 401:
          setServerError(
            message ||
              "Invalid or expired OTP."
          );
          break;

        case 403:
          setServerError(
            message ||
              "Maximum OTP attempts exceeded."
          );
          break;

        case 404:
          setServerError(
            message ||
              "OTP session not found."
          );
          break;

        case 429:
          setServerError(
            "Too many OTP verification attempts. Please try again later."
          );
          break;

        case 500:
          setServerError(
            "Server error. Please try again later."
          );
          break;

        default:
          if (!navigator.onLine) {
            setServerError(
              "No internet connection."
            );
          } else {
            setServerError(
              message ||
                "OTP verification failed."
            );
          }
      }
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
      {/* SERVER ERROR */}
      {serverError && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg">
          {serverError}
        </div>
      )}

      <p className="text-gray-600">
        Enter the OTP sent to your phone
      </p>

      {/* OTP INPUT */}
      <div>
        <input
          type="text"
          value={otp}
          maxLength={6}
          onChange={(e) => {
            const value =
              e.target.value.replace(
                /\D/g,
                ""
              );

            setOtp(value);
            setOtpError("");
            setServerError("");
          }}
          onKeyDown={handleKeyDown}
          placeholder="Enter OTP"
          className={`w-full p-3 rounded-lg outline-none ${
            otpError
              ? "bg-red-50 border border-red-500"
              : "bg-gray-100"
          }`}
        />

        {otpError && (
          <p className="text-red-500 text-xs mt-1">
            {otpError}
          </p>
        )}
      </div>

      {/* VERIFY BUTTON */}
      <button
        onClick={handleVerifyOtp}
        disabled={loading}
        className="w-full bg-[#2D9CDB] text-white py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading
          ? "Verifying..."
          : "Verify OTP"}
      </button>
    </div>
  );
}