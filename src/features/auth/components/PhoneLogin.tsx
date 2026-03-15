import { useState } from "react";

export default function PhoneLogin({ setScreen }: any) {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleOtp = () => {
    console.log(name, phone);
    setScreen("otp");
  };

  return (
    <div className="space-y-4">

      <input
        placeholder="Enter your name"
        className="w-full p-3 rounded-lg bg-gray-100"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Enter your phone number"
        className="w-full p-3 rounded-lg bg-gray-100"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <button
        onClick={handleOtp}
        className="w-full bg-[#2D9CDB] text-white py-3 rounded-lg"
      >
        Get OTP
      </button>

      <p className="text-center text-sm text-gray-500">
        Or Sign In with
      </p>

      <div className="flex gap-4">

        <button className="flex-1 border py-2 rounded-lg bg-white">
          Google
        </button>

        <button
          onClick={() => setScreen("email")}
          className="flex-1 border py-2 rounded-lg bg-white"
        >
          Email
        </button>

      </div>

      <p className="text-center text-sm">
        Don’t have any account?
        <span
          onClick={() => setScreen("register")}
          className="text-red-500 cursor-pointer ml-1"
        >
          Sign Up
        </span>
      </p>

    </div>
  );
}