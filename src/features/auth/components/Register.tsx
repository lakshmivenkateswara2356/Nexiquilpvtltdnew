import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { registerUser } from "../../../core/api/authapi";

export default function Register({
  setScreen,
}: {
  setScreen: (screen: string) => void;
}) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  // Validation Errors
  const [firstNameError, setFirstNameError] =
    useState("");

  const [lastNameError, setLastNameError] =
    useState("");

  const [phoneError, setPhoneError] =
    useState("");

  const [emailError, setEmailError] =
    useState("");

  const [passwordError, setPasswordError] =
    useState("");

  const [
    confirmPasswordError,
    setConfirmPasswordError,
  ] = useState("");

  const [serverError, setServerError] =
    useState("");

  const register = async () => {
    try {
      setFirstNameError("");
      setLastNameError("");
      setPhoneError("");
      setEmailError("");
      setPasswordError("");
      setConfirmPasswordError("");
      setServerError("");

      let isValid = true;

      if (!firstName.trim()) {
        setFirstNameError(
          "Please enter first name"
        );
        isValid = false;
      }

      if (!lastName.trim()) {
        setLastNameError(
          "Please enter last name"
        );
        isValid = false;
      }

      if (!phone.trim()) {
        setPhoneError(
          "Please enter phone number"
        );
        isValid = false;
      } else if (!/^\d{10}$/.test(phone)) {
        setPhoneError(
          "Please enter a valid 10 digit phone number"
        );
        isValid = false;
      }

      if (
        email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ) {
        setEmailError(
          "Please enter a valid email address"
        );
        isValid = false;
      }

      if (!password.trim()) {
        setPasswordError(
          "Please enter password"
        );
        isValid = false;
      } else if (password.length < 6) {
        setPasswordError(
          "Password must contain at least 6 characters"
        );
        isValid = false;
      }

      if (!confirmPassword.trim()) {
        setConfirmPasswordError(
          "Please confirm your password"
        );
        isValid = false;
      } else if (
        password !== confirmPassword
      ) {
        setConfirmPasswordError(
          "Passwords do not match"
        );
        isValid = false;
      }

      if (!isValid) return;

      setLoading(true);

      const response = await registerUser({
        role: "CUSTOMER",
        firstName,
        lastName,
        phone,
        email,
        password,
        confirmPassword,
      });

      console.log(
        "Register Response:",
        response
      );

      localStorage.setItem(
        "signupPhone",
        phone
      );

      localStorage.setItem(
        "otpType",
        "signup"
      );

      if (response?.requestId) {
        localStorage.setItem(
          "signupRequestId",
          response.requestId
        );
      }

      if (response?.expiryTime) {
        localStorage.setItem(
          "signupExpiry",
          String(response.expiryTime)
        );
      }

      setScreen("signupOtp");
   } catch (error: any) {
  console.error("Registration Error:", error);

  const status = error?.response?.status;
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
          "Unauthorized request."
      );
      break;

    case 409:
      if (
        message?.toLowerCase().includes("email")
      ) {
        setEmailError(
          "An account already exists with this email."
        );
      } else if (
        message?.toLowerCase().includes("phone")
      ) {
        setPhoneError(
          "An account already exists with this phone number."
        );
      } else {
        setServerError(
          message ||
            "Account already exists."
        );
      }
      break;

    case 429:
      setServerError(
        "Too many registration attempts. Please try again later."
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
            "Registration failed."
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
      register();
    }
  };

  return (
    
    <div className="space-y-3 ">
      {/* SERVER ERROR */}
      {serverError && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg ">
          {serverError}
        </div>
      )}

      {/* FIRST NAME */}
      <div >
        <input
          placeholder="First Name"
          className={`w-full p-2 rounded-lg text-[14px] outline-none ${
            firstNameError
              ? "bg-red-50 border border-red-500"
              : "bg-gray-100"
          }`}
          value={firstName}
          onChange={(e) => {
            setFirstName(e.target.value);
            setFirstNameError("");
          }}
          onKeyDown={handleKeyDown}
        />

        {firstNameError && (
          <p className="text-red-500 text-xs mt-1">
            {firstNameError}
          </p>
        )}
      </div>

      {/* LAST NAME */}
      <div>
        <input
          placeholder="Last Name"
          className={`w-full p-2 rounded-lg text-[14px] outline-none ${
            lastNameError
              ? "bg-red-50 border border-red-500"
              : "bg-gray-100"
          }`}
          value={lastName}
          onChange={(e) => {
            setLastName(e.target.value);
            setLastNameError("");
          }}
          onKeyDown={handleKeyDown}
        />

        {lastNameError && (
          <p className="text-red-500 text-xs mt-1">
            {lastNameError}
          </p>
        )}
      </div>

      {/* PHONE */}
      <div>
        <input
          type="tel"
          placeholder="Phone Number"
          maxLength={10}
          className={`w-full p-2 rounded-lg text-[14px] outline-none ${
            phoneError
              ? "bg-red-50 border border-red-500"
              : "bg-gray-100"
          }`}
          value={phone}
          onChange={(e) => {
            setPhone(
              e.target.value.replace(/\D/g, "")
            );
            setPhoneError("");
          }}
          onKeyDown={handleKeyDown}
        />

        {phoneError && (
          <p className="text-red-500 text-xs mt-1">
            {phoneError}
          </p>
        )}
      </div>

      {/* EMAIL */}
      <div>
        <input
          type="email"
          placeholder="Email (Optional)"
          className={`w-full p-2 rounded-lg text-[14px] outline-none ${
            emailError
              ? "bg-red-50 border border-red-500"
              : "bg-gray-100"
          }`}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setEmailError("");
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
            placeholder="Password"
            className={`w-full p-2 pr-10 rounded-lg text-[14px] outline-none ${
              passwordError
                ? "bg-red-50 border border-red-500"
                : "bg-gray-100"
            }`}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setPasswordError("");
            }}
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

        {passwordError && (
          <p className="text-red-500 text-xs mt-1">
            {passwordError}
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
            className={`w-full p-2 pr-10 rounded-lg text-[14px] outline-none ${
              confirmPasswordError
                ? "bg-red-50 border border-red-500"
                : "bg-gray-100"
            }`}
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(
                e.target.value
              );
              setConfirmPasswordError("");
            }}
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

        {confirmPasswordError && (
          <p className="text-red-500 text-xs mt-1">
            {confirmPasswordError}
          </p>
        )}
      </div>

      {/* SIGN UP BUTTON */}
      <button
        onClick={register}
        disabled={loading}
        className="w-full bg-[#2D9CDB] text-white py-2 rounded-lg text-[14px] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading
          ? "Creating Account..."
          : "Sign Up"}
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

      {/* SIGN IN */}
      <p className="text-center text-sm">
        Already have an account?
        <span
          onClick={() =>
            setScreen("email")
          }
          className="text-red-500 ml-1 cursor-pointer hover:underline"
        >
          Sign In
        </span>
      </p>
    </div>
  );
}