import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { loginEmail } from "../../../core/api/authapi";
import { useAuth } from "../../../core/Context/AuthContext";

export default function EmailLogin({ setScreen }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [serverError, setServerError] = useState("");

  const navigate = useNavigate();
  const { login: authLogin } = useAuth();

  const validate = () => {
    let isValid = true;

    setEmailError("");
    setPasswordError("");
    setServerError("");

    if (!email.trim()) {
      setEmailError("Please enter your email address");
      isValid = false;
    } else {
      const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        setEmailError(
          "Please enter a valid email address"
        );
        isValid = false;
      }
    }

    if (!password.trim()) {
      setPasswordError("Please enter your password");
      isValid = false;
    }

    return isValid;
  };

 const login = async () => {
  if (!validate()) return;

  try {
    setLoading(true);
    setServerError("");

    const response: any = await loginEmail(
      email.trim(),
      password
    );

    console.log(
      "========== LOGIN RESPONSE =========="
    );
    console.log(response);
    console.log("Token:", response?.token);
    console.log(
      "Refresh Token:",
      response?.refreshToken
    );
    console.log("Roles:", response?.roles);

    await authLogin({
      token: response.token,
      refreshToken: response.refreshToken,
      roles: response.roles || [],
    });

    console.log(
      "========== AUTH SAVED =========="
    );

    console.log(
      "Navigating to /Appointments"
    );

    navigate("/Appointments");
  } catch (error: any) {
    console.error("Login Error:", error);

    const status = error?.response?.status;
    const message =
      error?.response?.data?.message;

    switch (status) {
      case 400:
        setServerError(
          message ||
            "Please check your email and password."
        );
        break;

      case 401:
        setServerError(
          message ||
            "Invalid email or password."
        );
        break;

      case 403:
        setServerError(
          message ||
            "Your account does not have access."
        );
        break;

      case 404:
        setServerError(
          message || "Account not found."
        );
        break;

      case 429:
        setServerError(
          "Too many login attempts. Please try again in a few minutes."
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
              "Unable to sign in. Please try again."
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
      login();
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

      {/* EMAIL */}
      <div>
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          className={`w-full p-2 text-[14px] rounded-lg outline-none ${
            emailError
              ? "bg-red-50 border border-red-500"
              : "bg-gray-100"
          }`}
          onChange={(e) => {
            setEmail(e.target.value);
            setEmailError("");
            setServerError("");
          }}
          onKeyDown={handleKeyDown}
        />

        {emailError && (
          <p className="text-red-500 text-xs mt-1">
            {emailError}
          </p>
        )}
      </div>

      {/* PASSWORD */}
      <div>
        <div className="relative">
          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            placeholder="Enter your password"
            value={password}
            className={`w-full p-2 pr-10 text-[14px] rounded-lg outline-none ${
              passwordError
                ? "bg-red-50 border border-red-500"
                : "bg-gray-100"
            }`}
            onChange={(e) => {
              setPassword(e.target.value);
              setPasswordError("");
              setServerError("");
            }}
            onKeyDown={handleKeyDown}
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(!showPassword)
            }
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>

        {passwordError && (
          <p className="text-red-500 text-xs mt-1">
            {passwordError}
          </p>
        )}
      </div>

      {/* FORGOT PASSWORD */}
      <div className="flex justify-end">
        <button
          onClick={() =>
            setScreen("forgotPassword")
          }
          className="text-[14px] text-[#2D9CDB] hover:underline"
        >
          Forgot Password?
        </button>
      </div>

      {/* LOGIN BUTTON */}
      <button
        onClick={login}
        disabled={loading}
        className="w-full bg-[#2D9CDB] text-white py-2 rounded-lg text-[14px] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading
          ? "Signing In..."
          : "Sign In"}
      </button>

      {/* PHONE LOGIN */}
      <div className="flex gap-4">
        <button
          onClick={() =>
            setScreen("phone")
          }
          className="flex-1 border p-2 rounded-lg bg-white text-[14px] hover:bg-gray-50"
        >
          Phone Login
        </button>
      </div>

      {/* SIGN UP */}
      <p className="text-center text-sm">
        Don’t have an account?
        <span
          onClick={() =>
            setScreen("register")
          }
          className="text-red-500 ml-1 cursor-pointer hover:underline"
        >
          Sign Up
        </span>
      </p>
    </div>
  );
}