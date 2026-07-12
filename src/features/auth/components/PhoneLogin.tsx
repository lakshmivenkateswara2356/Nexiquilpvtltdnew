import { useState } from "react";
import { requestOtp } from "../../../core/api/authapi";

export default function PhoneLogin({ setScreen }: any) {
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const [phoneError, setPhoneError] =
    useState("");
  const [serverError, setServerError] =
    useState("");

  const handleOtp = async () => {
    try {
      setPhoneError("");
      setServerError("");

      if (!phone.trim()) {
        setPhoneError(
          "Please enter your phone number"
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

      const response = await requestOtp(
        phone.trim()
      );

      console.log("OTP Response:", response);

      localStorage.setItem("phone", phone);

      localStorage.setItem(
        "otpType",
        "login"
      );

      setScreen("otp");
    } catch (error: any) {
      console.error(
        "OTP Request Error:",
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

        case 401:
          setServerError(
            message ||
              "Phone number is not verified."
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

  return (
    <div className="space-y-4">
      {/* SERVER ERROR */}
      {serverError && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg">
          {serverError}
        </div>
      )}

      {/* PHONE */}
      <div>
        <input
          type="tel"
          maxLength={10}
          placeholder="Enter your phone number"
          value={phone}
          className={`w-full p-2 text-[14px] rounded-lg outline-none ${
            phoneError
              ? "bg-red-50 border border-red-500"
              : "bg-gray-100"
          }`}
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
        />

        {phoneError && (
          <p className="text-red-500 text-xs mt-1">
            {phoneError}
          </p>
        )}
      </div>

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
          onClick={() =>
            setScreen("email")
          }
          className="flex-1 border py-2 rounded-lg bg-white text-[14px] hover:bg-gray-50"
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
          className="text-red-500 cursor-pointer ml-1 hover:underline"
        >
          Sign Up
        </span>
      </p>
    </div>
  );
}