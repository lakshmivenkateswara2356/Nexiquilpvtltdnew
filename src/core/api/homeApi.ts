// src/core/api/homeApi.ts

import axiosClient from "./axiosClient";

export const getHomeData = async () => {
  try {
    const response = await axiosClient.get("/customer/appointments/home");

    return response.data;
  } catch (error) {
    console.error("HOME API ERROR:", error);
    throw error;
  }
};