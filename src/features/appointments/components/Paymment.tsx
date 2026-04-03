import { useState } from "react";
import { Calendar, MapPin } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import HammerImg from "../../../Assets/Appointment/hammer.png";

export default function BookingDetailsPage({ onSuccess }: any) {
  const location = useLocation();
  const navigate = useNavigate();

  const { service, profile, booking } = location.state || {};
  const { date: selectedDate, slot: selectedSlot, meetingType } = booking || {};

  const BASE_PRICE = service?.price || 150;

  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("card");

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    state: "",
    city: "",
    zip: "",
  });

  const [formErrors, setFormErrors] = useState<any>({});

  const [payment, setPayment] = useState({
    cardNumber: "",
    name: "",
    expiry: "",
    cvv: "",
  });

  const [paymentErrors, setPaymentErrors] = useState<any>({});

  const coupons: any = { SAVE20: 20, LEGAL10: 10, WELCOME50: 50 };

  const handleApplyCoupon = () => {
    const code = coupon.toUpperCase();
    if (coupons[code]) {
      setDiscount(coupons[code]);
      setCouponMsg(`Coupon applied! -$${coupons[code]}`);
    } else {
      setDiscount(0);
      setCouponMsg("Invalid coupon code");
    }
  };

  const total = BASE_PRICE - discount;

  const handleChange = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handlePaymentChange = (e: any) =>
    setPayment({ ...payment, [e.target.name]: e.target.value });

  const formatDate = (date: any) =>
    date
      ? new Date(date).toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        })
      : "--";

  // ---------- Validation ----------
  const validateForm = () => {
    const errors: any = {};
    if (!form.firstName.trim()) errors.firstName = "First name is required";
    if (!form.lastName.trim()) errors.lastName = "Last name is required";

    if (!form.email.trim()) errors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      errors.email = "Email is invalid";

    if (!form.phone.trim()) errors.phone = "Phone number is required";
    else if (!/^\d{10,15}$/.test(form.phone))
      errors.phone = "Enter a valid phone number (10-15 digits)";

    if (!form.country.trim()) errors.country = "Country is required";
    if (!form.state.trim()) errors.state = "State is required";
    if (!form.city.trim()) errors.city = "City is required";
    if (!form.zip.trim()) errors.zip = "ZIP code is required";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validatePayment = () => {
    const errors: any = {};
    if (paymentMethod === "card") {
      if (!payment.name.trim())
        errors.name = "Card holder name is required";
      else if (!/^[A-Za-z ]+$/.test(payment.name))
        errors.name = "Name should only contain letters and spaces";

      if (!payment.cardNumber.trim())
        errors.cardNumber = "Card number is required";
      else if (!/^\d{16}$/.test(payment.cardNumber))
        errors.cardNumber = "Card number must be 16 digits";

      if (!payment.expiry.trim())
        errors.expiry = "Expiry date is required";
      else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(payment.expiry))
        errors.expiry = "Expiry must be in MM/YY format";

      if (!payment.cvv.trim()) errors.cvv = "CVV is required";
      else if (!/^\d{3,4}$/.test(payment.cvv))
        errors.cvv = "CVV must be 3 or 4 digits";
    }

    setPaymentErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    if (validateForm()) setStep(2);
  };

  const handleSubmit = () => {
    if (validatePayment()) {
      const payload = {
        form,
        payment,
        paymentMethod,
        service,
        profile,
        booking: { date: selectedDate, slot: selectedSlot, meetingType },
        coupon,
        discount,
        total,
      };

      console.log("BOOKING PAYLOAD", payload);

      setTimeout(() => {
        if (onSuccess) onSuccess();
        navigate("/Booking-conform", { state: payload });
      }, 500);
    }
  };

  // ---------- JSX ----------
  return (
    <div className="bg-white min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_420px] gap-10">
        {/* LEFT SIDE */}
        <div>
          {step === 1 && (
            <>
              <h2 className="text-xl font-semibold border-b pb-2 mb-6 w-fit">
                Your Information
              </h2>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="First Name *"
                    name="firstName"
                    onChange={handleChange}
                    value={form.firstName}
                    error={formErrors.firstName}
                  />
                  <Input
                    label="Last Name *"
                    name="lastName"
                    onChange={handleChange}
                    value={form.lastName}
                    error={formErrors.lastName}
                  />
                </div>

                <Input
                  label="Email *"
                  name="email"
                  onChange={handleChange}
                  value={form.email}
                  error={formErrors.email}
                />
                <Input
                  label="Phone No *"
                  name="phone"
                  onChange={handleChange}
                  value={form.phone}
                  error={formErrors.phone}
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Country *"
                    name="country"
                    onChange={handleChange}
                    value={form.country}
                    error={formErrors.country}
                  />
                  <Input
                    label="State *"
                    name="state"
                    onChange={handleChange}
                    value={form.state}
                    error={formErrors.state}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="City *"
                    name="city"
                    onChange={handleChange}
                    value={form.city}
                    error={formErrors.city}
                  />
                  <Input
                    label="ZIP Code *"
                    name="zip"
                    onChange={handleChange}
                    value={form.zip}
                    error={formErrors.zip}
                  />
                </div>

                <button
                  onClick={handleNextStep}
                  className="w-full bg-black text-white py-3 rounded-xl font-medium mt-4"
                >
                  Next
                </button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="text-xl font-semibold border-b pb-2 mb-6 w-fit">
                Payment Info
              </h2>

              <div className="space-y-3 mb-6">
                <Radio
                  label="VISA"
                  value="visa"
                  selected={paymentMethod}
                  setSelected={setPaymentMethod}
                />
                <Radio
                  label="Google Pay"
                  value="gpay"
                  selected={paymentMethod}
                  setSelected={setPaymentMethod}
                />
                <Radio
                  label="Cash On Delivery"
                  value="cod"
                  selected={paymentMethod}
                  setSelected={setPaymentMethod}
                />
                <Radio
                  label="Add New Credit/Debit Card"
                  value="card"
                  selected={paymentMethod}
                  setSelected={setPaymentMethod}
                />
              </div>

              {paymentMethod === "card" && (
                <div className="space-y-4">
                  <Input
                    label="Card Holder Name *"
                    name="name"
                    onChange={handlePaymentChange}
                    value={payment.name}
                    error={paymentErrors.name}
                  />
                  <Input
                    label="Card Number *"
                    name="cardNumber"
                    onChange={handlePaymentChange}
                    value={payment.cardNumber}
                    error={paymentErrors.cardNumber}
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Expiration Date *"
                      placeholder="MM/YY"
                      name="expiry"
                      onChange={handlePaymentChange}
                      value={payment.expiry}
                      error={paymentErrors.expiry}
                    />
                    <Input
                      label="CVV *"
                      name="cvv"
                      onChange={handlePaymentChange}
                      value={payment.cvv}
                      error={paymentErrors.cvv}
                    />
                  </div>
                </div>
              )}

              <button
                onClick={handleSubmit}
                className="w-full bg-black text-white py-3 rounded-xl font-medium mt-6"
              >
                Place Order (${total})
              </button>
            </>
          )}
        </div>

        {/* RIGHT SUMMARY */}
        <div className="bg-[#f2f2f2] max-h-[100%] rounded-2xl shadow-md overflow-hidden">
          <div className="bg-[#ebebeb] px-6 py-4 border-b">
            <h3 className="font-semibold">Booking Summary</h3>
            <p className="text-xs text-gray-600">
              Review your consultation details
            </p>
          </div>

          <div className="p-6 bg-[#f2f2f2] space-y-5">
            <div className="flex items-center gap-3">
              <img
                src={
                  profile?.image || "https://randomuser.me/api/portraits/women/44.jpg"
                }
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="font-bold text-sm">{profile?.businessName || "--"}</p>
                <p className="text-xs font-semibold text-gray-700">{profile?.ownerName || "--"}</p>
              </div>
            </div>

            <div className="flex flex-row justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-700">SERVICE</p>
                <p className="font-bold text-sm">{service?.title || "--"}</p>
              </div>
              <div 
              >
                
                <img src={HammerImg} alt="Service Icon" className="w-4 h-4 mt-1" />
              </div>
            </div>

            <div className="flex flex-row justify-between">
              <div>
               <p className="text-xs font-semibold text-gray-700">DATE&TIME</p>
              <div className="flex items-center font-bold gap-2 text-sm">
                {formatDate(selectedDate)} at {selectedSlot || "--"}
              </div>
              </div>
              <div>
                <Calendar size={14} className="text-[#2F7FB5]" />
              </div>
            </div>

            <div className="flex items-center font-bold gap-2 text-sm">
              <MapPin size={16} className="text-[#2F7FB5]" />
              {meetingType || "--"}
            </div>

            <hr />

            {/* Coupon */}
            <div>
              <p className="text-sm font-medium mb-2">Coupon Code</p>
              <div className="flex gap-2">
                <input
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Enter coupon"
                  className="border rounded-lg px-3 py-2 text-sm flex-1"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="bg-black text-white px-4 rounded-lg text-sm"
                >
                  Apply
                </button>
              </div>
              {couponMsg && (
                <p
                  className={`text-xs mt-1 ${
                    discount ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {couponMsg}
                </p>
              )}
            </div>

            <hr />

            <div className="flex justify-between text-sm">
              <span>Consultation Fee</span>
              <span>${BASE_PRICE}</span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between text-green-600 text-sm">
                <span>Coupon Discount</span>
                <span>- ${discount}</span>
              </div>
            )}

            <div className="flex justify-between font-semibold text-lg">
              <span>Total Amount</span>
              <span>${total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({ label, error, ...props }: any) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium">{label}</label>
      <input
        {...props}
        className={`border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#2F7FB5] ${
          error ? "border-red-500" : ""
        }`}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}

function Radio({ label, value, selected, setSelected }: any) {
  return (
    <label className="flex items-center gap-3 border rounded-lg px-4 py-3 cursor-pointer hover:border-black">
      <input
        type="radio"
        checked={selected === value}
        onChange={() => setSelected(value)}
      />
      <span className="text-sm">{label}</span>
    </label>
  );
}