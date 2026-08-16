"use client";

import { useState } from "react";
import { useEffect } from "react";

import {
  Calendar,
  MapPin,
  CreditCard,
  Wallet,
  Smartphone,
} from "lucide-react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import HammerImg from "../../../Assets/Appointment/hammer.png";
import { createBooking } from "../../../core/api/detailsapi";


export default function BookingDetailsPage({
  onSuccess,
}: any) {

  const location = useLocation();

  const navigate = useNavigate();

  const {
    service,
    serviceId: stateServiceId, // real UUID passed from bookingsuccess.tsx
    profile,
    booking,
  } = location.state || {};

  console.log("LOCATION STATE =", location.state);
console.log("SERVICE =", service);
console.log("PROFILE =", profile);
console.log("BOOKING =", booking);
console.log("LOCATION STATE =", location.state);
console.log("PROFILE =", profile);

useEffect(() => {
  console.log("PROFILE DATA", profile);
}, [profile]);

  const selectedDate = booking?.date || null;
const selectedSlot = booking?.slot || null;
const meetingType = booking?.meetingType || "Virtual";
const selectedPlan = booking?.selectedPlan || null;

 const BASE_PRICE =
  selectedPlan?.price || 0;

  /* ================= STATES ================= */

  const [step, setStep] =
    useState(1);

  const [paymentMethod, setPaymentMethod] =
    useState("card");

  const [coupon, setCoupon] =
    useState("");

  const [discount, setDiscount] =
    useState(0);

  const [couponMsg, setCouponMsg] =
    useState("");

  const [showTerms, setShowTerms] =
    useState(false);


  // const [backendData, setBackendData] =
  // useState<any>(null);

const [loading, setLoading] =
  useState(false);

  

    const prefill = location.state?.customerPrefill || {};

const [form, setForm] = useState({
  firstName: prefill.firstName || "",
  lastName: prefill.lastName || "",
  email: prefill.email || "",
  phone: prefill.phone || "",
  country: prefill.country || "",
  state: prefill.state || "",
  address2: prefill.address2 || "",
  city: prefill.city || "",
  zip: prefill.zip || "",
});

// useEffect(() => {
//   async function loadBackend() {
//     console.log("=================================");
//     console.log("🔥 CHECKOUT PREVIEW STARTED");
//     console.log("=================================");

//     const serviceId =
//       stateServiceId ||
//       service?.serviceId ||
//       service?.id;

//     const pricingOptionId =
//       booking?.selectedPlan?.pricingOptionId ||
//       booking?.selectedPlan?.id;

//     const customerId =
//       localStorage.getItem("userId");

//     const slotIdentifier =
//       booking?.slot?.slotIdentifier ||
//       booking?.slot?.slotId;

//     console.log("CHECKOUT PREVIEW INPUT:", {
//       serviceId,
//       pricingOptionId,
//       customerId,
//       slotIdentifier,
//     });

//     if (
//       !serviceId ||
//       !pricingOptionId ||
//       !customerId ||
//       !slotIdentifier
//     ) {
//       console.error(
//         "❌ MISSING CHECKOUT PREVIEW DATA",
//         {
//           serviceId,
//           pricingOptionId,
//           customerId,
//           slotIdentifier,
//         }
//       );

//       setLoading(false);
//       return;
//     }

//     try {
//       setLoading(true);

//       console.log(
//         "🚀 CALLING getCheckoutPreview()..."
//       );

//       const data = await getCheckoutPreview({
//         serviceId,
//         pricingOptionId,
//         customerId,
//         slotIdentifier,
//       });

//       console.log(
//         "================================="
//       );

//       console.log(
//         "✅ CHECKOUT PREVIEW RESPONSE:"
//       );

//       console.log(data);

//       console.log(
//         "CHECKOUT SESSION ID:",
//         data?.checkoutSessionId
//       );

//       console.log(
//         "================================="
//       );

//       setBackendData(data);

//       const p =
//         data?.customerPrefill || {};

//       setForm((prev) => ({
//         ...prev,

//         firstName:
//           p.firstName ||
//           prev.firstName,

//         lastName:
//           p.lastName ||
//           prev.lastName,

//         email:
//           p.email ||
//           prev.email,

//         phone:
//           p.phone ||
//           prev.phone,
//       }));

//     } catch (error: any) {

//       console.error(
//         "❌ CHECKOUT PREVIEW FAILED"
//       );

//       console.error(
//         "ERROR:",
//         error
//       );

//       console.error(
//         "RESPONSE:",
//         error?.response?.data
//       );

//       console.error(
//         "STATUS:",
//         error?.response?.status
//       );

//     } finally {
//       setLoading(false);
//     }
//   }

//   loadBackend();

// }, [
//   stateServiceId,
//   service,
//   booking,
// ]);

  const [formErrors, setFormErrors] =
    useState<any>({});

  const [payment, setPayment] =
    useState({
      cardNumber: "",
      name: "",
      expiry: "",
      cvv: "",
    });

  const [paymentErrors, setPaymentErrors] =
    useState<any>({});



    
  /* ================= COUPONS ================= */

  const coupons: any = {
    SAVE20: 20,
    LEGAL10: 10,
    WELCOME50: 50,
  };

  const handleApplyCoupon = () => {

    const code =
      coupon.toUpperCase();

    if (coupons[code]) {

      setDiscount(coupons[code]);

      setCouponMsg(
        `Coupon applied! -$${coupons[code]}`
      );

    } else {

      setDiscount(0);

      setCouponMsg(
        "Invalid coupon code"
      );

    }

  };

  const total =
  BASE_PRICE - discount;

  /* ================= HANDLERS ================= */

  const handleChange = (e: any) =>
    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });

  const handlePaymentChange = (
    e: any
  ) =>
    setPayment({
      ...payment,
      [e.target.name]:
        e.target.value,
    });

    

  const formatDate = (
    date: any
  ) =>
    date
      ? new Date(
          date
        ).toLocaleDateString(
          "en-US",
          {
            weekday: "short",
            month: "short",
            day: "numeric",
          }
        )
      : "--";


      const formatTime = (dateString: string) => {
  if (!dateString) return "--";

  return new Date(dateString).toLocaleTimeString(
    "en-IN",
    {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }
  );
};

  /* ================= VALIDATION ================= */

  const validateForm = () => {

    const errors: any = {};

    if (!form.firstName.trim())
      errors.firstName =
        "First name is required";

    if (!form.lastName.trim())
      errors.lastName =
        "Last name is required";

    if (!form.email.trim())
      errors.email =
        "Email is required";

    else if (
      !/\S+@\S+\.\S+/.test(
        form.email
      )
    )
      errors.email =
        "Invalid email";

    if (!form.phone.trim())
      errors.phone =
        "Phone is required";

    if (!form.country.trim())
      errors.country =
        "Country is required";

    if (!form.state.trim())
      errors.state =
        "State is required";

    if (!form.city.trim())
      errors.city =
        "City is required";

    if (!form.zip.trim())
      errors.zip =
        "ZIP code is required";

    setFormErrors(errors);

    return (
      Object.keys(errors)
        .length === 0
    );

  };

  const validatePayment = () => {

    const errors: any = {};

    if (
      paymentMethod === "card"
    ) {

      if (!payment.name.trim())
        errors.name =
          "Card holder name required";

      if (
        !payment.cardNumber.trim()
      )
        errors.cardNumber =
          "Card number required";

      if (
        !/^\d{16}$/.test(
          payment.cardNumber
        )
      )
        errors.cardNumber =
          "Card number must be 16 digits";

      if (!payment.expiry.trim())
        errors.expiry =
          "Expiry required";

      if (!payment.cvv.trim())
        errors.cvv =
          "CVV required";

    }

    setPaymentErrors(errors);

    return (
      Object.keys(errors)
        .length === 0
    );

  };





  /* ================= NEXT ================= */

  const handleNextStep = () => {

    if (validateForm()) {

      setStep(2);

    }

  };

  /* ================= SUBMIT ================= */

const handleSubmit = async () => {
  if (!validatePayment()) {
    return;
  }

  console.log("🔥 PLACE ORDER CLICKED");

  const serviceId =
    stateServiceId ||
    service?.serviceId ||
    service?.id;

  const pricingOptionId =
    booking?.selectedPlan?.pricingOptionId ||
    booking?.selectedPlan?.id;

  const customerId =
    localStorage.getItem("userId");

  const slotIdentifier =
    booking?.slotIdentifier ||
    booking?.slot?.slotIdentifier ||
    booking?.slot?.slotId;

  console.log("========== BOOKING INPUT ==========");

  console.log({
    customerId,
    serviceId,
    pricingOptionId,
    slotIdentifier,
    paymentRequired: false,
    paymentMethod,
  });

  if (
    !customerId ||
    !serviceId ||
    !pricingOptionId ||
    !slotIdentifier
  ) {
    console.error("❌ Missing booking information", {
      customerId,
      serviceId,
      pricingOptionId,
      slotIdentifier,
    });

    alert(
      "Booking information is missing. Please go back and select the service and time again."
    );

    return;
  }

  try {
    setLoading(true);

    console.log("🚀 Creating booking...");

    const bookingResponse = await createBooking({
      customerId,
      serviceId,
      pricingOptionId,
      slotIdentifier,
      paymentRequired: false,
      paymentMethod,
    });

    console.log("✅ BOOKING CREATED:", bookingResponse);

    const payload = {
      form,
      paymentMethod,
      service,
      profile,

      booking: {
        date: selectedDate,
        slot: selectedSlot,
        meetingType,
        selectedPlan,
      },

      coupon,
      discount,
      total,

      backendBooking: bookingResponse,
    };

    navigate("/Booking-conform", {
      state: payload,
    });

    if (onSuccess) {
      onSuccess();
    }

  } catch (error: any) {
    console.error("❌ CREATE BOOKING FAILED:", error);

    console.error(
      "RESPONSE:",
      error?.response?.data
    );

    console.error(
      "STATUS:",
      error?.response?.status
    );

    alert(
      error?.response?.data?.message ||
      "Booking failed. Please try again."
    );

  } finally {
    setLoading(false);
  }
};

  /* ================= CANCEL ================= */

  const handleCancel = () => {

    navigate(-1);

  };

  return (

    <div className="bg-white min-h-screen py-12 px-6">

      <div
        className="
          max-w-6xl
          mx-auto
          grid
          md:grid-cols-[1fr_420px]
          gap-10
        "
      >

        {/* ================= LEFT ================= */}

        <div>

          {/* STEP 1 */}

          {step === 1 && (

            <>

              <button
                onClick={() =>
                  navigate(-1)
                }
                className="
                  mb-5
                  text-sm
                  font-semibold
                  flex
                  items-center
                  gap-2
                "
              >

                ← Back

              </button>

              <h2
                className="
                  text-xl
                  font-semibold
                  border-b
                  pb-2
                  mb-6
                  w-fit
                "
              >

                Your Information

              </h2>

              <div className="space-y-4">

                <div className="grid grid-cols-2 gap-4">

                  <Input
                    label="First Name *"
                    name="firstName"
                    onChange={
                      handleChange
                    }
                    value={
                      form.firstName
                    }
                    error={
                      formErrors.firstName
                    }
                  />

                  <Input
                    label="Last Name *"
                    name="lastName"
                    onChange={
                      handleChange
                    }
                    value={
                      form.lastName
                    }
                    error={
                      formErrors.lastName
                    }
                  />

                </div>

                <Input
                  label="Email *"
                  name="email"
                  onChange={
                    handleChange
                  }
                  value={form.email}
                  error={
                    formErrors.email
                  }
                />

                <Input
                  label="Phone No *"
                  name="phone"
                  onChange={
                    handleChange
                  }
                  value={form.phone}
                  error={
                    formErrors.phone
                  }
                />

                <div className="grid grid-cols-2 gap-4">

                  <Input
                    label="Country *"
                    name="country"
                    onChange={
                      handleChange
                    }
                    value={
                      form.country
                    }
                    error={
                      formErrors.country
                    }
                  />

                  <Input
                    label="State *"
                    name="state"
                    onChange={
                      handleChange
                    }
                    value={form.state}
                    error={
                      formErrors.state
                    }
                  />

                </div>

                  <Input
  label="Address line 2 "
  name="address2"
  onChange={handleChange}
  value={form.address2}
  error={formErrors.address2}
/>

                <div className="grid grid-cols-2 gap-4">

                  <Input
                    label="City *"
                    name="city"
                    onChange={
                      handleChange
                    }
                    value={form.city}
                    error={
                      formErrors.city
                    }
                  />

                  <Input
                    label="ZIP Code *"
                    name="zip"
                    onChange={
                      handleChange
                    }
                    value={form.zip}
                    error={
                      formErrors.zip
                    }
                  />

                </div>

                

                <button
                  onClick={
                    handleNextStep
                  }
                  className="
                    w-full
                    bg-black
                    text-white
                    py-3
                    rounded-[15px]
                    font-medium
                    mt-4
                  "
                >

                  Next

                </button>

              </div>

            </>

          )}

          {/* STEP 2 */}

          {step === 2 && (

            <>

              <button
                onClick={() =>
                  setStep(1)
                }
                className="
                  mb-5
                  text-sm
                  font-semibold
                  flex
                  items-center
                  gap-2
                "
              >

                ← Back

              </button>

              <h2
                className="
                  text-xl
                  font-semibold
                  border-b
                  pb-2
                  mb-6
                  w-fit
                "
              >

                Payment Info

              </h2>

              {/* PAYMENT METHODS */}

              <div className="space-y-3 mb-6">

                <PaymentCard
                  title="Google Pay"
                  subtitle="Fast secure payment"
                  icon={
                    <Wallet
                      size={20}
                    />
                  }
                  value="gpay"
                  selected={
                    paymentMethod
                  }
                  setSelected={
                    setPaymentMethod
                  }
                />

                <PaymentCard
                  title="PhonePe"
                  subtitle="UPI Payment"
                  icon={
                    <Smartphone
                      size={20}
                    />
                  }
                  value="phonepe"
                  selected={
                    paymentMethod
                  }
                  setSelected={
                    setPaymentMethod
                  }
                />

                {/* <PaymentCard
                  title="VISA"
                  subtitle="Secure card payment"
                  icon={
                    <CreditCard
                      size={20}
                    />
                  }
                  value="visa"
                  selected={
                    paymentMethod
                  }
                  setSelected={
                    setPaymentMethod
                  }
                /> */}

                <PaymentCard
                  title="Cash On Delivery"
                  subtitle="Pay after service"
                  icon={
                    <Wallet
                      size={20}
                    />
                  }
                  value="cod"
                  selected={
                    paymentMethod
                  }
                  setSelected={
                    setPaymentMethod
                  }
                />

                <PaymentCard
                  title="Add New Card"
                  subtitle="Debit / Credit Card"
                  icon={
                    <CreditCard
                      size={20}
                    />
                  }
                  value="card"
                  selected={
                    paymentMethod
                  }
                  setSelected={
                    setPaymentMethod
                  }
                />

              </div>

              {/* CARD FORM */}

              {paymentMethod ===
                "card" && (

                <div className="space-y-4">

                  <Input
                    label="Card Holder Name *"
                    name="name"
                    onChange={
                      handlePaymentChange
                    }
                    value={
                      payment.name
                    }
                    error={
                      paymentErrors.name
                    }
                  />

                  <Input
                    label="Card Number *"
                    name="cardNumber"
                    onChange={
                      handlePaymentChange
                    }
                    value={
                      payment.cardNumber
                    }
                    error={
                      paymentErrors.cardNumber
                    }
                  />

                  <div className="grid grid-cols-2 gap-4">

                    <Input
                      label="Expiration Date *"
                      name="expiry"
                      onChange={
                        handlePaymentChange
                      }
                      value={
                        payment.expiry
                      }
                      error={
                        paymentErrors.expiry
                      }
                    />

                    <Input
                      label="CVV *"
                      name="cvv"
                      onChange={
                        handlePaymentChange
                      }
                      value={
                        payment.cvv
                      }
                      error={
                        paymentErrors.cvv
                      }
                    />

                  </div>

                </div>

              )}

              {/* BUTTONS */}

              <div className="flex gap-3 mt-6">

                <button
  onClick={handleSubmit}
  disabled={loading}
  className="
    w-full
    bg-black
    text-white
    py-3
    rounded-[15px]
    font-medium
    disabled:opacity-50
    disabled:cursor-not-allowed
  "
>
  {loading
    ? "Processing..."
    : `Place Order (₹${total})`
  }
</button>

                <button
                  onClick={
                    handleCancel
                  }
                  className="
                    w-full
                    border
                    border-red-500
                    text-red-500
                    py-3
                    rounded-[15px]
                    font-medium
                  "
                >

                  Cancel Booking

                </button>

              </div>

            </>

          )}

        </div>

        {/* ================= RIGHT SUMMARY ================= */}

        <div
          className="
            bg-[#f2f2f2]
            rounded-2xl
            shadow-md
            lg:sticky
            h-[670px]
            overflow-hidden
            
          lg:top-[50px]
      flex
      flex-col
      gap-6
      transition-all
      duration-300"
        >

          <div
            className="
              bg-[#ebebeb]
              px-6
              py-4
              border-b
            "
          >

            <h3 className="font-semibold">
              Booking Summary
            </h3>

            <p className="text-xs text-gray-600">
              Review your consultation details
            </p>

          </div>

          <div className="p-6  space-y-5">

            <div className="flex items-center gap-3">

              <img
                src={
                  profile?.image
                }
                className="
                  w-10
                  h-10
                  rounded-full
                "
              />

              <div>

                <p className="font-bold text-sm">
                  {
                    profile?.businessName
                  }
                </p>

                <p
                  className="
                    text-xs
                    font-semibold
                    text-gray-700
                  "
                >
                  {
                    profile?.ownerName
                  }
                </p>

              </div>

            </div>

            <div className="flex justify-between">

              <div>

                <p
                  className="
                    text-xs
                    font-semibold
                    text-gray-700
                  "
                >

                  SERVICE

                </p>

                <p className="font-bold text-sm">
                  {
                    service?.title
                  }
                </p>

              </div>

              <img
                src={HammerImg}
                className="
                  w-4
                  h-4
                  mt-1
                "
              />

            </div>

            <div className="flex justify-between">

              <div>

                <p
                  className="
                    text-xs
                    font-semibold
                    text-gray-700
                  "
                >

                  DATE & TIME

                </p>

                <div
                  className="
                    flex
                    items-center
                    gap-2
                    text-sm
                    font-bold
                  "
                >

                   {formatDate(selectedDate)} at{" "}
  {selectedSlot?.startTime && selectedSlot?.endTime
  ? `${formatTime(
      selectedSlot.startTime
    )} - ${formatTime(
      selectedSlot.endTime
    )}`
  : "--"}

                </div>

              </div>

              <Calendar
                size={14}
                className="text-[#2F7FB5]"
              />

            </div>

            <div
              className="
                flex
                items-center
                gap-2
                font-bold
                text-sm
              "
            >

              <MapPin
                size={16}
                className="text-[#2F7FB5]"
              />

              {meetingType ||
                "--"}

            </div>

            {/* PACKAGE */}

            <div>

              <p
                className="
                  text-xs
                  font-semibold
                  text-gray-700
                "
              >

                SELECTED PACKAGE

              </p>

              <p
                className="
                  font-bold
                  text-[#2F7FB5]
                  mt-1
                "
              >

                {selectedPlan?.displayName || "--"}

              </p>

            </div>

            <hr />

            {/* COUPON */}

            <div>

              <p
                className="
                  text-sm
                  font-medium
                  mb-2
                "
              >

                Coupon Code

              </p>

              <div className="flex gap-2">

                <input
                  value={coupon}
                  onChange={(e) =>
                    setCoupon(
                      e.target.value
                    )
                  }
                  className="
                    border
                    rounded-[15px]
                    px-4
                    py-2
                    text-sm
                    flex-1
                  "
                />

                <button
                  onClick={
                    handleApplyCoupon
                  }
                  className="
                    bg-black
                    text-white
                    px-5
                    rounded-[15px]
                    text-sm
                  "
                >

                  Apply

                </button>

              </div>

              {couponMsg && (

                <p
                  className="
                    text-xs
                    mt-2
                    text-green-600
                  "
                >

                  {couponMsg}

                </p>

              )}

            </div>

            <hr />

            <div className="flex justify-between text-sm">

              <span>
                Consultation Fee
              </span>

              <span>
                ₹{BASE_PRICE}
              </span>

            </div>

            {discount > 0 && (

              <div
                className="
                  flex
                  justify-between
                  text-green-600
                  text-sm
                "
              >

                <span>
                  Coupon Discount
                </span>

                <span>
                  - ₹{discount}
                </span>

              </div>

            )}

            {/* TERMS */}

            

            <div
              className="
                flex
                justify-between
                font-semibold
                text-lg
              "
            >

              <span>
                Total Amount
              </span>

              <span>
                ₹{total}
              </span>

            </div>
<div
              className="
                flex
                justify-between
                text-xs
              "
            >

              <span>
                Refund &
                Cancellation Terms
              </span>

              <button
                onClick={() =>
                  setShowTerms(
                    true
                  )
                }
                className="
                  bg-black
                  text-white
                  px-4
                  py-2
                  rounded-[12px]
                "
              >

                View

              </button>

            </div>
          </div>
          

        </div>
        

      </div>

      {/* TERMS MODAL */}

      {showTerms && (

        <div
          className="
            fixed
            inset-0
            bg-black/50
            flex
            items-center
            justify-center
            z-50
          "
        >

          <div
            className="
              bg-white
              p-6
              rounded-2xl
              max-w-lg
              w-full
            "
          >

            <h2
              className="
                text-lg
                font-semibold
                mb-3
              "
            >

              Refund &
              Cancellation Policy

            </h2>

            <p
              className="
                text-sm
                whitespace-pre-line
              "
            >

              {profile?.cancellationTerms ||
                "No policy provided."}

            </p>

            <button
              onClick={() =>
                setShowTerms(
                  false
                )
              }
              className="
                mt-5
                w-full
                bg-black
                text-white
                py-3
                rounded-[30px]
              "
            >

              Close

            </button>

          </div>

        </div>

      )}

    </div>
  );
}

/* ================= INPUT ================= */

function Input({
  label,
  error,
  ...props
}: any) {

  return (

    <div className="flex flex-col gap-1">

      <label
        className="
          text-sm
          font-medium
        "
      >

        {label}

      </label>

      <input
        {...props}
        className={`
          border
          rounded-[14px]
          px-4
          py-3
          text-sm
          outline-none

          ${
            error
              ? "border-red-500"
              : "border-gray-300"
          }
        `}
      />

      {error && (

        <span
          className="
            text-xs
            text-red-500
          "
        >

          {error}

        </span>

      )}

    </div>

  );
}

/* ================= PAYMENT CARD ================= */

function PaymentCard({
  title,
  subtitle,
  icon,
  value,
  selected,
  setSelected,
}: any) {

  return (

    <label
      className={`
        flex
        items-center
        justify-between
        border
        rounded-[24px]
        px-4
        py-4
        cursor-pointer
        transition-all

        ${
          selected === value
            ? "border-black bg-gray-50"
            : "border-gray-200"
        }
      `}
    >

      <div
        className="
          flex
          items-center
          gap-3
        "
      >

        <div
          className="
            w-10
            h-10
            rounded-full
            bg-black
            text-white
            flex
            items-center
            justify-center
          "
        >

          {icon}

        </div>

        <div>

          <p className="font-semibold text-sm">
            {title}
          </p>

          <p className="text-xs text-gray-500">
            {subtitle}
          </p>

        </div>

      </div>

      <input
        type="radio"
        checked={
          selected === value
        }
        onChange={() =>
          setSelected(value)
        }
      />

    </label>

  );
}