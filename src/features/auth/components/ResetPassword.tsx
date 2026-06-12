import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

import { resetPassword } from "../../../core/api/authapi";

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

  const handleResetPassword = async () => {
    try {
      if (!phone) {
        alert(
          "Phone number not found. Please restart forgot password flow."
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

      if (!newPassword.trim()) {
        alert("Please enter new password");
        return;
      }

      if (newPassword.length < 6) {
        alert(
          "Password must contain at least 6 characters"
        );
        return;
      }

      if (!confirmPassword.trim()) {
        alert("Please confirm password");
        return;
      }

      if (newPassword !== confirmPassword) {
        alert("Passwords do not match");
        return;
      }

      setLoading(true);

      const response = await resetPassword({
        phone,
        otp,
        newPassword,
        confirmPassword,
      });

      localStorage.removeItem("resetPhone");

      alert(
        response?.message ||
          "Password reset successful"
      );

      setScreen("email");
    } catch (error: any) {
      console.error(error);

      alert(
        error?.response?.data?.message ||
          error?.message ||
          "Password reset failed"
      );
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
      {/* PHONE */}
      <input
        type="text"
        value={phone}
        readOnly
        className="w-full p-2 text-[14px] rounded-lg bg-gray-100 text-gray-500"
      />

      {/* OTP */}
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
        onKeyDown={handleKeyDown}
        className="w-full p-2 text-[14px] rounded-lg bg-gray-100 outline-none"
      />

      {/* NEW PASSWORD */}
      <div className="relative">
        <input
          type={
            showNewPassword
              ? "text"
              : "password"
          }
          placeholder="New Password"
          value={newPassword}
          onChange={(e) =>
            setNewPassword(e.target.value)
          }
          onKeyDown={handleKeyDown}
          className="w-full p-2 pr-10 text-[14px] rounded-lg bg-gray-100 outline-none"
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

      {/* CONFIRM PASSWORD */}
      <div className="relative">
        <input
          type={
            showConfirmPassword
              ? "text"
              : "password"
          }
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) =>
            setConfirmPassword(
              e.target.value
            )
          }
          onKeyDown={handleKeyDown}
          className="w-full p-2 pr-10 text-[14px] rounded-lg bg-gray-100 outline-none"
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