import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

// import { resetPassword } from "../../../core/api/authapi";

export default function ResetPassword({
  setScreen,
}: {
  setScreen: (screen: string) => void;
}) {
  const [phone] = useState(
    localStorage.getItem("resetPhone") || ""
  );

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [loading, setLoading] = useState(false);

  const [showNewPassword, setShowNewPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [otpError, setOtpError] =
    useState("");

  const [newPasswordError, setNewPasswordError] =
    useState("");

  const [
    confirmPasswordError,
    setConfirmPasswordError,
  ] = useState("");

  const [serverError, setServerError] =
    useState("");

  const handleResetPassword = async () => {
    try {
      setOtpError("");
      setNewPasswordError("");
      setConfirmPasswordError("");
      setServerError("");

      if (!phone) {
        setServerError(
          "Phone number not found. Please restart forgot password flow."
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

      if (!newPassword.trim()) {
        setNewPasswordError(
          "Please enter new password"
        );
        return;
      }

      if (newPassword.length < 8) {
        setNewPasswordError(
          "Password must contain at least 8 characters"
        );
        return;
      }

      if (!confirmPassword.trim()) {
        setConfirmPasswordError(
          "Please confirm password"
        );
        return;
      }

      if (newPassword !== confirmPassword) {
        setConfirmPasswordError(
          "Passwords do not match"
        );
        return;
      }

      setLoading(true);

      // const response: any =
      //   await resetPassword({
      //     phone,
      //     otp,
      //     newPassword,
      //     confirmPassword,
      //   });

      localStorage.removeItem(
        "resetPhone"
      );

      setScreen("email");
    } catch (error: any) {
      console.error(
        "Reset Password Error:",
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
              "Please check the entered details."
          );
          break;

        case 401:
          setServerError(
            message ||
              "Invalid or expired OTP."
          );
          break;

        case 404:
          setServerError(
            message ||
              "User or reset session not found."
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
                "Password reset failed."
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
      handleResetPassword();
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
      <input
        type="text"
        value={phone}
        readOnly
        className="w-full p-2 text-[14px] rounded-lg bg-gray-100 text-gray-500"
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
          className={`w-full p-2 text-[14px] rounded-lg outline-none ${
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

      {/* NEW PASSWORD */}
      <div>
        <div className="relative">
          <input
            type={
              showNewPassword
                ? "text"
                : "password"
            }
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => {
              setNewPassword(
                e.target.value
              );
              setNewPasswordError("");
              setServerError("");
            }}
            onKeyDown={handleKeyDown}
            className={`w-full p-2 pr-10 text-[14px] rounded-lg outline-none ${
              newPasswordError
                ? "bg-red-50 border border-red-500"
                : "bg-gray-100"
            }`}
          />

          <button
            type="button"
            onClick={() =>
              setShowNewPassword(
                !showNewPassword
              )
            }
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showNewPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>

        {newPasswordError && (
          <p className="text-red-500 text-xs mt-1">
            {newPasswordError}
          </p>
        )}
      </div>

      {/* CONFIRM PASSWORD */}
      <div>
        <div className="relative">
          <input
            type={
              showConfirmPassword
                ? "text"
                : "password"
            }
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(
                e.target.value
              );
              setConfirmPasswordError("");
              setServerError("");
            }}
            onKeyDown={handleKeyDown}
            className={`w-full p-2 pr-10 text-[14px] rounded-lg outline-none ${
              confirmPasswordError
                ? "bg-red-50 border border-red-500"
                : "bg-gray-100"
            }`}
          />

          <button
            type="button"
            onClick={() =>
              setShowConfirmPassword(
                !showConfirmPassword
              )
            }
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showConfirmPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>

        {confirmPasswordError && (
          <p className="text-red-500 text-xs mt-1">
            {confirmPasswordError}
          </p>
        )}
      </div>

      {/* RESET BUTTON */}
      <button
        onClick={handleResetPassword}
        disabled={loading}
        className="w-full bg-[#2D9CDB] text-white py-2 text-[14px] rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading
          ? "Resetting..."
          : "Reset Password"}
      </button>

      {/* BACK BUTTON */}
      <button
        onClick={() =>
          setScreen("forgotPassword")
        }
        className="w-full border py-2 text-[14px] rounded-lg hover:bg-gray-50"
      >
        Back
      </button>
    </div>
  );
}