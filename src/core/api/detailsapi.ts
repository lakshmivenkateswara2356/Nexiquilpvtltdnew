// core/api/detailsapi.ts

import axiosClient from "./axiosClient";
import { APPOINTMENTS } from "./apiConstants";

/**
 * GET checkout preview
 */
// export const getCheckoutPreview = async (params: {
//   serviceId: string;
//   pricingOptionId: string;
//   customerId: string;
//   slotIdentifier: string;
// }) => {
//   const response = await axiosClient.get(
//     APPOINTMENTS.CHECKOUT_PREVIEW,
//     { params }
//   );

//   return response.data;
// };


/**
 * POST create booking
 */
export const createBooking = async (payload: {
  customerId: string;
  serviceId: string;
  pricingOptionId: string;
  slotIdentifier: string;
  checkoutSessionId: string;
  paymentRequired: boolean;
  paymentMethod?: string;
  paymentReferenceId?: string;
  idempotencyKey?: string;
}) => {
  const response = await axiosClient.post(
    APPOINTMENTS.CREATE_BOOKING,
    payload
  );

  return response.data;
};