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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div
        className="relative w-[95%] max-w-[1160px] h-[90vh] max-h-[700px] flex flex-col md:flex-row rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl bg-cover bg-center"
        style={{
          backgroundImage: `url(${food})`,
        }}
      >
        {/* LEFT IMAGE (Hidden on Mobile) */}
        <div className="hidden md:block w-1/2"></div>

        {/* RIGHT PANEL */}
        <div className="w-full md:w-1/2 flex items-center h-full justify-center">
          <div className="relative h-full rounded-2xl sm:rounded-3xl backdrop-blur-3xl bg-white/40 md:bg-transparent border border-white/30 shadow-xl p-5 sm:p-8 md:p-[59px] w-full overflow-y-auto">
            {/* CLOSE */}
            <button
              onClick={() => close?.()}
              className="absolute right-4 top-4 w-8 h-8 flex items-center justify-center rounded-full bg-white shadow z-10 hover:bg-gray-100 transition"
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
               <Register setScreen={setScreen} />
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