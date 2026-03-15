export default function OtpVerify() {

  return (
    <div>

      <p className="mb-4 text-gray-600">
        Enter your OTP
      </p>

      <div className="flex gap-2 mb-6">

        {[1,2,3,4,5,6].map((i)=>(
          <input
          key={i}
          maxLength={1}
          className="w-10 h-10 text-center rounded bg-gray-100"
          />
        ))}

      </div>

      <button className="w-full bg-[#2D9CDB] text-white py-3 rounded-lg">
        Submit
      </button>

    </div>
  );
}