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

  const navigate = useNavigate();
  const { login: authLogin } = useAuth();

  const login = async () => {
    try {
      if (!email.trim()) {
        alert("Please enter email");
        return;
      }

      const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        alert("Please enter a valid email");
        return;
      }

      if (!password.trim()) {
        alert("Please enter password");
        return;
      }

      setLoading(true);

      const response: any =
        await loginEmail(email, password);

      await authLogin({
        token: response.token,
        refreshToken:
          response.refreshToken,
        roles: response.roles,
      });

      alert("Login Successful");

      navigate("/dashboard");
    } catch (error: any) {
      console.error(error);

      alert(
        error?.response?.data?.message ||
          error?.message ||
          "Invalid email or password"
      );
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
      {/* EMAIL */}
      <input
        type="email"
        placeholder="Enter your email address"
        value={email}
        className="w-full p-2 text-[14px] rounded-lg bg-gray-100 outline-none"
        onChange={(e) =>
          setEmail(e.target.value)
        }
        onKeyDown={handleKeyDown}
      />

      {/* PASSWORD */}
      <div className="relative">
        <input
          type={
            showPassword
              ? "text"
              : "password"
          }
          placeholder="Enter your password"
          value={password}
          className="w-full p-2 pr-10 text-[14px] rounded-lg bg-gray-100 outline-none"
          onChange={(e) =>
            setPassword(e.target.value)
          }
          onKeyDown={handleKeyDown}
        />

        <button
          type="button"
          onClick={() =>
            setShowPassword(
              !showPassword
            )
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

      {/* FORGOT PASSWORD */}
      <div className="flex justify-end">
        <button
          onClick={() =>
            setScreen(
              "forgotPassword"
            )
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