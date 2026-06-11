import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { registerUser } from "../../auth/services/authApi";

export default function Register({ setScreen }: any) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const register = async () => {
    try {
      if (
        !name.trim() ||
        !email.trim() ||
        !password.trim() ||
        !confirmPassword.trim()
      ) {
        alert("Please fill all fields");
        return;
      }

      const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        alert("Please enter a valid email");
        return;
      }

      if (password.length < 6) {
        alert(
          "Password must contain at least 6 characters"
        );
        return;
      }

      if (password !== confirmPassword) {
        alert(
          "Password and Confirm Password do not match"
        );
        return;
      }

      setLoading(true);

      await registerUser({
        name,
        email,
        password,
      });

      alert("Registration successful");

      setScreen("email");
    } catch (error: any) {
      console.error(error);

      alert(
        error?.message ||
          error?.response?.data?.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Enter") {
      register();
    }
  };

  return (
    <div className="space-y-3">
      {/* NAME */}
      <input
        placeholder="Enter your name"
        className="w-full p-2 rounded-lg bg-gray-100 text-[14px] outline-none"
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      {/* EMAIL */}
      <input
        type="email"
        placeholder="Enter your email"
        className="w-full p-2 rounded-lg bg-gray-100 text-[14px] outline-none"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      {/* PASSWORD */}
      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          className="w-full p-2 pr-10 rounded-lg bg-gray-100 text-[14px] outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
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

      {/* CONFIRM PASSWORD */}
      <div className="relative">
        <input
          type={
            showConfirmPassword
              ? "text"
              : "password"
          }
          placeholder="Confirm your password"
          className="w-full p-2 pr-10 rounded-lg bg-gray-100 text-[14px] outline-none"
          value={confirmPassword}
          onChange={(e) =>
            setConfirmPassword(e.target.value)
          }
          onKeyDown={handleKeyDown}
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

      {/* SIGN UP BUTTON */}
      <button
        onClick={register}
        disabled={loading}
        className="w-full bg-[#2D9CDB] text-white py-3 rounded-lg text-[14px] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Creating Account..." : "Sign Up"}
      </button>

      {/* PHONE LOGIN */}
      <div className="flex gap-4">
        <button
          onClick={() => setScreen("phone")}
          className="flex-1 border p-2 rounded-lg bg-white text-[14px] hover:bg-gray-50"
        >
          Phone
        </button>
      </div>

      {/* SIGN IN */}
      <p className="text-center text-sm">
        Already have an account?
        <span
          onClick={() => setScreen("email")}
          className="text-red-500 ml-1 cursor-pointer hover:underline"
        >
          Sign In
        </span>
      </p>
    </div>
  );
}