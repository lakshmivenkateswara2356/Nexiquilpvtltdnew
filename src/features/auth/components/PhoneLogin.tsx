import { useState } from "react";
import { requestOtp } from "../../../core/api/authapi";

export default function PhoneLogin({ setScreen }: any) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleOtp = async () => {
    try {
      const response = await requestOtp(
        name,
        phone
      );

      console.log(response);

      localStorage.setItem("phone", phone);

      setScreen("otp");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-4">
      <input
        placeholder="Enter your name"
        className="w-full p-2 text-[14px] rounded-lg bg-gray-100"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <input
        placeholder="Enter your phone number"
        className="w-full p-2 text-[14px] rounded-lg bg-gray-100"
        value={phone}
        onChange={(e) =>
          setPhone(e.target.value)
        }
      />

      <button
        onClick={handleOtp}
        className="w-full bg-[#2D9CDB] text-white py-2 rounded-lg text-[14px]"
      >
        Get OTP
      </button>

      <p className="text-center text-sm text-gray-500">
        Or Sign In with
      </p>

      <div className="flex gap-4">
        {/* <button className="flex-1 border py-2 rounded-lg bg-white">
          Google
        </button> */}

        <button
          onClick={() => setScreen("email")}
          className="flex-1 border py-2 rounded-lg bg-white text-[14px]"
        >
          Email
        </button>
      </div>

      <p className="text-center text-sm">
        Don’t have any account?
        <span
          onClick={() =>
            setScreen("register")
          }
          className="text-red-500 cursor-pointer ml-1"
        >
          Sign Up
        </span>
      </p>
    </div>
  );
}