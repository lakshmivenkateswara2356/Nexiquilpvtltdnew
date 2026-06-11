/* ================================
   CALENDAR + TIME SLOTS API MOCK
   calendarApi.ts
================================ */

export const calendarApiResponse = {
  serviceId: "550e8400-e29b-41d4-a716-446655440005",

  serviceName: "Meal Planning Service",

  provider: {
    providerId: "550e8400-e29b-41d4-a716-446655440006",

    providerName: "NutritionHub",

    providerImage:
      "https://cdn.caloryehive.com/providers/nutritionhub.jpg",

    averageRating: 4.5,

    totalReviews: 12,
  },

  availability: [
    {
      date: "2026-06-07",

      day: "SAT",

      isAvailable: true,

      slots: [
        {
          slotId: "slot-001",

          startTime: "09:00 AM",

          endTime: "09:30 AM",

          isBooked: false,

          meetingType: "VIRTUAL",
        },

        {
          slotId: "slot-002",

          startTime: "10:00 AM",

          endTime: "10:30 AM",

          isBooked: true,

          meetingType: "VIRTUAL",
        },

        {
          slotId: "slot-003",

          startTime: "11:00 AM",

          endTime: "11:30 AM",

          isBooked: true,

          meetingType: "IN_PERSON",
        },
      ],
    },

    {
      date: "2026-05-22",

      day: "FRI",

      isAvailable: true,

      slots: [
        {
          slotId: "slot-004",

          startTime: "01:00 PM",

          endTime: "01:30 PM",

          isBooked: false,

          meetingType: "VIRTUAL",
        },

        {
          slotId: "slot-005",

          startTime: "03:00 PM",

          endTime: "03:30 PM",

          isBooked: false,

          meetingType: "HYBRID",
        },

        {
          slotId: "slot-006",

          startTime: "05:00 PM",

          endTime: "05:30 PM",

          isBooked: true,

          meetingType: "IN_PERSON",
        },
      ],
    },

    {
      date: "2026-05-23",

      day: "SAT",

      isAvailable: true,

      slots: [
        {
          slotId: "slot-004",

          startTime: "01:00 PM",

          endTime: "01:30 PM",

          isBooked: false,

          meetingType: "VIRTUAL",
        },

        {
          slotId: "slot-005",

          startTime: "03:00 PM",

          endTime: "03:30 PM",

          isBooked: false,

          meetingType: "HYBRID",
        },

        {
          slotId: "slot-006",

          startTime: "05:00 PM",

          endTime: "05:30 PM",

          isBooked: true,

          meetingType: "IN_PERSON",
        },
      ],
    },

    {
      date: "2026-05-24",

      day: "SUN",

      isAvailable: true,

      slots: [
        {
          slotId: "slot-007",

          startTime: "08:00 AM",

          endTime: "08:30 AM",

          isBooked: false,

          meetingType: "VIRTUAL",
        },

        {
          slotId: "slot-008",

          startTime: "09:00 AM",

          endTime: "09:30 AM",

          isBooked: false,

          meetingType: "VIRTUAL",
        },

        {
          slotId: "slot-009",

          startTime: "10:00 AM",

          endTime: "10:30 AM",

          isBooked: false,

          meetingType: "IN_PERSON",
        },
      ],
    },
  ],

  bookingSettings: {
    slotDurationInMinutes: 30,

    bufferTimeInMinutes: 15,

    maxBookingsPerDay: 10,

    advanceBookingDays: 30,

    cancellationAllowed: true,

    rescheduleAllowed: true,
  },
};