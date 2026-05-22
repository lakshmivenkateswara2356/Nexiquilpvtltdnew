export const fetchAvailableSlots = async (_date: string) => {
  await new Promise((res) => setTimeout(res, 500));

  return [
    { time: "09:00 AM", available: true },
    { time: "10:30 AM", available: true },
    { time: "01:00 PM", available: true },
    { time: "02:30 PM", available: true },
    { time: "04:00 PM", available: true },
    { time: "05:30 PM", available: false },
  ];
};

export const bookAppointment = async (payload: any) => {
  await new Promise((res) => setTimeout(res, 1000));

  return {
    success: true,
    message: "Booking Confirmed",
    data: payload,
  };
};