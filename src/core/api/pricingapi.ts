// pricing.ts

export const pricingApiResponse = {
  pricingStrategy: "VARIABLE",

  pricingOptions: [
    {
      pricingOptionId:
        "550e8400-e29b-41d4-a716-446655440005",

      displayName: "Silver",

      description:
        "Basic Risk Assessment with 2 Monthly Consultations",

      price: 499,

      durationMinutes: 60,

      sessionsPerBooking: 2,

      features: [
        "Basic Risk Assessment",
        "2 Monthly Consultations",
        "Standard Support",
      ],

      active: false,
    },

    {
      pricingOptionId:
        "550e8400-e29b-41d4-a716-446655440006",

      displayName: "Gold",

      description:
        "Advanced Corporate Shield with Weekly Strategy Calls",

      price: 1299,

      durationMinutes: 90,

      sessionsPerBooking: 4,

      features: [
        "Advanced Corporate Shield",
        "Weekly Strategy Calls",
        "Priority Document Review",
        "24/7 Crisis Access",
      ],

      active: true,
    },

    {
      pricingOptionId:
        "550e8400-e29b-41d4-a716-446655440007",

      displayName: "Platinum",

      description:
        "Full Board Representation with Unlimited Consultations",

      price: 3499,

      durationMinutes: 120,

      sessionsPerBooking: 8,

      features: [
        "Full Board Representation",
        "International IP Security",
        "Unlimited Consultations",
      ],

      active: false,
    },
  ],
};