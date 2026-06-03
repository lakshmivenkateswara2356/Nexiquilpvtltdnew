import React from "react";

interface CheckoutLayoutProps {
  left: React.ReactNode;
  right: React.ReactNode;
}

export default function CheckoutLayout({
  left,
  right,
}: CheckoutLayoutProps) {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-8">
        <div className="grid lg:grid-cols-[1fr_420px] gap-8">
          <div>{left}</div>

          <div>{right}</div>
        </div>
      </div>
    </div>
  );
}