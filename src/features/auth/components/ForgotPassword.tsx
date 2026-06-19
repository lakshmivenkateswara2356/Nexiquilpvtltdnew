import { useState } from "react";
import { forgotPasswordRequest } from "../../../core/api/authapi";

export default function ForgotPassword({
  setScreen,
}: {
  setScreen: (screen: string) => void;
}) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const [phoneError, setPhoneError] =
    useState("");

  const [serverError, setServerError] =
    useState("");

  const sendOtp = async () => {
    try {
      setPhoneError("");
      setServerError("");

      if (!phone.trim()) {
        setPhoneError(
          "Please enter phone number"
        );
        return;
      }

      if (!/^\d{10}$/.test(phone)) {
        setPhoneError(
          "Please enter a valid 10 digit phone number"
        );
        return;
      }

      setLoading(true);

      const response: any =
        await forgotPasswordRequest(
          phone.trim()
        );

      localStorage.setItem(
        "resetPhone",
        phone
      );

      localStorage.setItem(
        "resetRequestId",
        response?.requestId || ""
      );

      setScreen("resetPassword");
    } catch (error: any) {
      console.error(
        "Forgot Password Error:",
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
              "Please enter a valid phone number."
          );
          break;

        case 404:
          setServerError(
            message ||
              "No account found with this phone number."
          );
          break;

        case 429:
          setServerError(
            "Too many OTP requests. Please try again later."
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
                "Failed to send OTP."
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
      sendOtp();
    }
  };

  return (
    <div className="space-y-4">
      {serverError && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg">
          {serverError}
        </div>
      )}

      <p className="text-sm text-gray-600">
        Enter your registered phone number
        to receive a password reset OTP.
      </p>

      <div>
        <input
          type="tel"
          placeholder="Enter phone number"
          value={phone}
          maxLength={10}
          onChange={(e) => {
            const value =
              e.target.value.replace(
                /\D/g,
                ""
              );

            setPhone(value);
            setPhoneError("");
            setServerError("");
          }}
          onKeyDown={handleKeyDown}
          className={`w-full p-3 rounded-lg outline-none ${
            phoneError
              ? "bg-red-50 border border-red-500"
              : "bg-gray-100"
          }`}
        />

        {phoneError && (
          <p className="text-red-500 text-xs mt-1">
            {phoneError}
          </p>
        )}
      </div>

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