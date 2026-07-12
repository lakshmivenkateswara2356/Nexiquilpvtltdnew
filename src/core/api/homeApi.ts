// src/core/api/homeApi.ts

import axiosClient from "./axiosClient";
import { APPOINTMENTS } from "./apiConstants";

export const getHomeData = async () => {
  try {
    const response = await axiosClient.get(APPOINTMENTS.HOME);
    return response.data;
  } catch (error) {
    console.error("HOME API ERROR:", error);
    throw error;
  }
};