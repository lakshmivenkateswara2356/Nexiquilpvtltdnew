import { useState } from "react";
import {
  Eye,
  EyeOff,
  CheckCircle,
  XCircle,
  User,
  Briefcase,
} from "lucide-react";
import { registerUser, registerBusinessUser } from "../../../core/api/authapi";

export default function Register({
  setScreen,
}: {
  setScreen: (screen: string) => void;
}) {
  const [role, setRole] = useState<"customer" | "business">("customer");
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

  const [confirmPasswordError, setConfirmPasswordError] =
    useState("");

  const [serverError, setServerError] =
    useState("");

  /* ---------------- PASSWORD VALIDATION ---------------- */
  const passwordChecks = {
    minLength: password.length >= 8,
    upperCase: /[A-Z]/.test(password),
    lowerCase: /[a-z]/.test(password),
    numeric: /\d/.test(password),
    specialChar: /[!@#$%^&*()]/.test(password),

    noFirstName: firstName
      ? !password.toLowerCase().includes(firstName.toLowerCase())
      : true,

    noLastName: lastName
      ? !password.toLowerCase().includes(lastName.toLowerCase())
      : true,

    noEmail: email
      ? !password
          .toLowerCase()
          .includes(email.split("@")[0]?.toLowerCase() || "")
      : true,

    noPhone: phone ? !password.includes(phone) : true,
  };

  const isPasswordValid =
    passwordChecks.minLength &&
    passwordChecks.upperCase &&
    passwordChecks.lowerCase &&
    passwordChecks.numeric &&
    passwordChecks.specialChar &&
    passwordChecks.noFirstName &&
    passwordChecks.noLastName &&
    passwordChecks.noEmail &&
    passwordChecks.noPhone;

  const Requirement = ({
    valid,
    text,
  }: {
    valid: boolean;
    text: string;
  }) => (
    <div className="flex items-center gap-2">
      {valid ? (
        <CheckCircle size={14} className="text-green-500" />
      ) : (
        <XCircle size={14} className="text-red-500" />
      )}

      <span className={`text-xs ${valid ? "text-green-600" : "text-red-500"}`}>
        {text}
      </span>
    </div>
  );

  /* ---------------- REGISTER ---------------- */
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
        setFirstNameError("Please enter first name");
        isValid = false;
      }

      if (!lastName.trim()) {
        setLastNameError("Please enter last name");
        isValid = false;
      }

      if (!phone.trim()) {
        setPhoneError("Please enter phone number");
        isValid = false;
      } else if (!/^\d{10}$/.test(phone)) {
        setPhoneError("Please enter valid 10 digit phone number");
        isValid = false;
      }

      if (role === "business" && !email.trim()) {
        setEmailError("Email is mandatory for business registration");
        isValid = false;
      } else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setEmailError("Please enter valid email");
        isValid = false;
      }

      if (!password.trim()) {
        setPasswordError("Please enter password");
        isValid = false;
      } else if (!isPasswordValid) {
        setPasswordError("Password does not meet requirements");
        isValid = false;
      }

      if (!confirmPassword.trim()) {
        setConfirmPasswordError("Please confirm password");
        isValid = false;
      } else if (password !== confirmPassword) {
        setConfirmPasswordError("Passwords do not match");
        isValid = false;
      }

      if (!isValid) return;

      setLoading(true);

      const payload = {
        firstName,
        lastName,
        phone,
        email,
        password,
        confirmPassword,
      };

      const response =
        role === "business"
          ? await registerBusinessUser({ ...payload, email: email.trim() })
          : await registerUser(payload);

      localStorage.setItem("signupPhone", phone);
      localStorage.setItem("otpType", "signup");

      if (response?.requestId) {
        localStorage.setItem("signupRequestId", response.requestId);
      }

      if (response?.expiryTime) {
        localStorage.setItem("signupExpiry", String(response.expiryTime));
      }

      setScreen("signupOtp");
    } catch (error: any) {
      const status = error?.response?.status;
      const message = error?.response?.data?.message;

      if (status === 409) {
        setEmailError("Account already exists");
      } else {
        setServerError(message || "Registration failed");
      }
    } finally {
      setLoading(false);
    }
  };

  // const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  //   if (e.key === "Enter") register();
  // };
  

  return (
    <div className="space-y-3">
      {/* ACCOUNT TYPE SELECTION */}
      <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1 rounded-xl text-xs font-medium">
        <button
          type="button"
          onClick={() => setRole("customer")}
          className={`flex items-center justify-center gap-1 py-1.5 rounded-lg transition-all ${
            role === "customer"
              ? "bg-white text-blue-600 shadow-sm font-semibold"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <User size={14} />
          <span>Customer</span>
        </button>
        <button
          type="button"
          onClick={() => setRole("business")}
          className={`flex items-center justify-center gap-1 py-1.5 rounded-lg transition-all ${
            role === "business"
              ? "bg-white text-blue-600 shadow-sm font-semibold"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <Briefcase size={14} />
          <span>Business</span>
        </button>
      </div>

      {serverError && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-lg">
          {serverError}
        </div>
      )}

      {/* FIRST NAME */}
      <input
        placeholder="First Name"
        className="w-full p-2 rounded-lg bg-gray-100 text-[14px]"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />
      {firstNameError && <p className="text-red-500 text-xs">{firstNameError}</p>}

      {/* LAST NAME */}
      <input
        placeholder="Last Name"
        className="w-full p-2 rounded-lg bg-gray-100 text-[14px]"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
      />
      {lastNameError && <p className="text-red-500 text-xs">{lastNameError}</p>}

      {/* PHONE */}
      <input
        placeholder="Phone"
        className="w-full p-2 rounded-lg bg-gray-100 text-[14px]"
        value={phone}
        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
      />
      {phoneError && <p className="text-red-500 text-xs">{phoneError}</p>}

      {/* EMAIL */}
      <input
        placeholder={role === "business" ? "Email (required for business)" : "Email (optional)"}
        className="w-full p-2 rounded-lg bg-gray-100 text-[14px]"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {emailError && <p className="text-red-500 text-xs">{emailError}</p>}

      {/* ---------------- PASSWORD (UPDATED UI) ---------------- */}
      <div>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full p-2 pr-10 rounded-lg bg-gray-100 text-[14px]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {/* ALWAYS VISIBLE RULES */}
        <div className="mt-3 bg-gray-50 border rounded-lg p-3 space-y-2">
          <Requirement valid={passwordChecks.minLength} text="Min 8 characters" />
          <Requirement valid={passwordChecks.upperCase} text="Uppercase letter" />
          <Requirement valid={passwordChecks.lowerCase} text="Lowercase letter" />
          <Requirement valid={passwordChecks.numeric} text="Number" />
          <Requirement valid={passwordChecks.specialChar} text="Special char" />
          <Requirement
            valid={
              passwordChecks.noFirstName &&
              passwordChecks.noLastName &&
              passwordChecks.noEmail &&
              passwordChecks.noPhone
            }
            text="No personal info allowed"
          />
        </div>

        {passwordError && <p className="text-red-500 text-xs">{passwordError}</p>}
      </div>

      {/* CONFIRM PASSWORD */}
      <div className="relative">
  <input
    type={showConfirmPassword ? "text" : "password"}
    placeholder="Confirm Password"
    className="w-full p-2 pr-10 rounded-lg bg-gray-100 text-[14px]"
    value={confirmPassword}
    onChange={(e) =>
      setConfirmPassword(e.target.value)
    }
  />

  <button
    type="button"
    onClick={() =>
      setShowConfirmPassword(
        !showConfirmPassword
      )
    }
    className="absolute right-3 top-1/2 -translate-y-1/2"
  >
    {showConfirmPassword ? (
      <EyeOff size={18} />
    ) : (
      <Eye size={18} />
    )}
  </button>
</div>
      {confirmPasswordError && (
        <p className="text-red-500 text-xs">{confirmPasswordError}</p>
      )}

      {/* BUTTON */}
      <button
        onClick={register}
        disabled={loading}
        className="w-full bg-[#2D9CDB] text-white py-2 rounded-lg text-[14px]"
      >
        {loading ? "Creating Account..." : "Sign Up"}
      </button>
    </div>
  );
}