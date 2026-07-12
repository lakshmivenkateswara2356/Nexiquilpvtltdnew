// core/api/detailsApi.ts

import axiosClient from "./axiosClient";
import { APPOINTMENTS } from "./apiConstants";

/**
 * GET /api/v1/customer/appointments/checkout/preview
 * Returns CheckoutPreviewResponse including customerPrefill, businessInfo,
 * serviceInfo, pricingSummary, scheduleInfo, checkoutSessionId, and cancellationPolicies.
 */
export const getCheckoutPreview = async (params: {
  serviceId: string;
  pricingOptionId: string;
  customerId: string;
  slotIdentifier: string;
}) => {
  const response = await axiosClient.get(APPOINTMENTS.CHECKOUT_PREVIEW, { params });
  return response.data;
};