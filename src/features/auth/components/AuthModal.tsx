import { useState } from "react";

import PhoneLogin from "./PhoneLogin";
import OtpVerify from "./OtpVerify";
import SignupOtpVerify from "./SignupOtpVerify";

import EmailLogin from "./EmailLogin";
import Register from "./Register";
import ForgotPassword from "./ForgotPassword";
import ResetPassword from "./ResetPassword";

import food from "../../../Assets/Loginimgs/login.png";
import logo from "../../../Assets/companylogo/caloryhivlogo.png";

export default function AuthModal({
  close,
}: {
  close?: () => void;
}) {
  const [screen, setScreen] =
    useState("phone");

  const getTitle = () => {
    switch (screen) {
      case "register":
        return "Create Account";

      case "signupOtp":
        return "Verify Phone";

      case "forgotPassword":
        return "Forgot Password";

      case "resetPassword":
        return "Reset Password";

      case "otp":
        return "Verify OTP";

      default:
        return "Sign In";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div
        className="relative w-[1160px] h-[700px] flex rounded-3xl overflow-hidden shadow-2xl bg-cover bg-center"
        style={{
          backgroundImage: `url(${food})`,
        }}
      >
        {/* LEFT IMAGE */}
        <div className="w-1/2"></div>

        {/* RIGHT PANEL */}
        <div className="w-1/2 flex items-center h-full justify-center ">
          <div className="relative h-full rounded-3xl backdrop-blur-3xl border border-white/30 shadow-xl p-[59px] w-full">
            {/* CLOSE */}
            <button
              onClick={() => close?.()}
              className="absolute right-4 top-4 w-8 h-8 flex items-center justify-center rounded-full bg-white shadow"
            >
              ✕
            </button>

            {/* LOGO */}
            <div className="flex justify-start mt-[-20px] mb-2">
              <img
                src={logo}
                className="h-16"
                alt="logo"
              />
            </div>

            {/* TITLE */}
            <h2 className="text-2xl mt-[-20px] font-bold text-left mb-2">
              {getTitle()}
            </h2>

            {/* SCREENS */}
            <div className="">
              {screen === "phone" && (
                <PhoneLogin
                  setScreen={setScreen}
                />
              )}

              {screen === "otp" && (
                <OtpVerify
                  setScreen={setScreen}
                />
              )}

              {screen === "signupOtp" && (
                <SignupOtpVerify
                  setScreen={setScreen}
                />
              )}

              {screen === "email" && (
                <EmailLogin
                  setScreen={setScreen}
                />
              )}

              {screen === "register" && (
                <Register
                  setScreen={setScreen}
                />
              )}

              {screen ===
                "forgotPassword" && (
                <ForgotPassword
                  setScreen={setScreen}
                />
              )}

              {screen ===
                "resetPassword" && (
                <ResetPassword
                  setScreen={setScreen}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}