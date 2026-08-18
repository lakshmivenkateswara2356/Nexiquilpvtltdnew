import axiosClient from "../../../core/api/axiosClient";
import { APPOINTMENTS } from "../../../core/api/apiConstants";

export interface BookingRequest {
  checkoutSessionId: string;
  customerId: string;
  serviceId: string;
  pricingOptionId: string;
  slotIdentifier: string;
  paymentRequired: boolean;
  paymentReferenceId?: string;
  paymentMethod?: string;
  idempotencyKey?: string;
}

/**
 * Fetch available time slots for a service on a given date.
 * Delegates to the real availability endpoint.
 */
export const fetchAvailableSlots = async (
  serviceId: string,
  pricingOptionId: string,
  date: string
) => {
  const response = await axiosClient.get(
    APPOINTMENTS.AVAILABILITY_DAY(serviceId),
    { params: { pricingOptionId, date } }
  );
  return response.data;
};

/**
 * Create a booking for a customer.
 * POST /api/v1/customer/appointments/bookings
 * Backend DTO: CreateCustomerBookingRequest
 */
export const bookAppointment = async (payload: BookingRequest) => {
  const response = await axiosClient.post(APPOINTMENTS.CREATE_BOOKING, payload);
  return response.data;
};

/**
 * Fetch the authenticated customer's bookings.
 * GET /api/v1/customer/appointments/bookings/me
 */
export const getMyBookings = async (params?: {
  status?: string;
  from?: string;
  to?: string;
  page?: number;
  size?: number;
}) => {
  const response = await axiosClient.get(APPOINTMENTS.MY_BOOKINGS, { params });
  return response.data;
};