import { useState } from "react";

import DeliveryAddressStep from "./Checkoutflow/DeliveryAddressStep";
import PaymentStep from "./Checkoutflow/PaymentStep";
import OrderPlacedStep from "./Checkoutflow/OrderPlacedStep";
import OrderConfirmedStep from "./Checkoutflow/OrderConfirmedStep";
import LiveTrackingStep from "./Checkoutflow/LiveTrackingStep";
import DeliveredStep from "./Checkoutflow/DeliveredStep";

export default function CheckoutFlow() {
  const [step, setStep] = useState(1);

  return (
    <>
      {step === 1 && (
        <DeliveryAddressStep
          onNext={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <PaymentStep
          onBack={() => setStep(1)}
          onNext={() => setStep(3)}
        />
      )}

      {step === 3 && (
        <OrderPlacedStep
          onBack={() => setStep(2)}
          onNext={() => setStep(4)}
        />
      )}

      {step === 4 && (
        <OrderConfirmedStep
          onBack={() => setStep(3)}
          onNext={() => setStep(5)}
        />
      )}

      {step === 5 && (
        <LiveTrackingStep
          onBack={() => setStep(4)}
          onDelivered={() => setStep(6)}
        />
      )}

      {step === 6 && (
        <DeliveredStep
          onBack={() => setStep(5)}
        />
      )}
    </>
  );
}