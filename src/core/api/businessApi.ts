import axiosClient from "./axiosClient";
import { PROVIDERS } from "./apiConstants";

export const getBusinessProfile = async (businessId: string) => {
  const response = await axiosClient.get(PROVIDERS.PROFILE(businessId));
  return response.data;
};

export const getBusinessReviews = async (businessId: string, page = 0, size = 10) => {
  const response = await axiosClient.get(PROVIDERS.REVIEWS(businessId), {
    params: { page, size },
  });
  return response.data;
};

export const submitBusinessReview = async (
  businessId: string,
  payload: { rating: number; comment: string; serviceId?: string }
) => {
  const response = await axiosClient.post(PROVIDERS.SUBMIT_REVIEW(businessId), payload);
  return response.data;
};

export const reactToReview = async (reviewId: number | string, reaction: "like" | "dislike") => {
  const response = await axiosClient.post(`/api/v1/customer/appointments/reviews/${reviewId}/react`, {
    reaction,
  });
  return response.data;
};