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

  const [otpError, setOtpError] =
    useState("");

  const [serverError, setServerError] =
    useState("");

  const navigate = useNavigate();

  const { login } = useAuth();

  const phone =
    localStorage.getItem("signupPhone") || "";

  const handleVerifyOtp = async () => {
    try {
      setOtpError("");
      setServerError("");

      if (!phone) {
        setServerError(
          "Phone number not found. Please register again."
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

      localStorage.removeItem(
        "signupRequestId"
      );

      localStorage.removeItem(
        "signupExpiry"
      );

      navigate("/appointments");
    } catch (error: any) {
      console.error(
        "Signup OTP Verify Error:",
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
              "OTP verification failed."
          );
          break;

        case 404:
          setServerError(
            message ||
              "OTP session not found."
          );
          break;

        case 409:
          setServerError(
            message ||
              "Phone number already verified."
          );
          break;

        case 429:
          setServerError(
            "Too many attempts. Please try again later."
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

      <p className="text-sm text-gray-600">
        Enter the OTP sent to your phone
      </p>

      {/* PHONE */}
      <input
        type="text"
        value={phone}
        readOnly
        className="w-full p-2 rounded-lg bg-gray-100 text-gray-500"
      />

      {/* OTP */}
      <div>
        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          maxLength={6}
          onChange={(e) => {
            setOtp(
              e.target.value.replace(
                /\D/g,
                ""
              )
            );
            setOtpError("");
            setServerError("");
          }}
          onKeyDown={handleKeyDown}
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
          : "Verify Phone"}
      </button>

      {/* BACK BUTTON */}
      <button
        onClick={() =>
          setScreen("register")
        }
        disabled={loading}
        className="w-full border py-3 rounded-lg hover:bg-gray-50 disabled:opacity-50"
      >
        Back To Register
      </button>
    </div>
  );
}