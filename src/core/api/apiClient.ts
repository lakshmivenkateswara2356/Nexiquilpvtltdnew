const BASE_URL = import.meta.env.VITE_BASE_URL;

export const apiClient = async (
  endpoint: string,
  options: RequestInit = {}
) => {
  const response = await fetch(
    `${BASE_URL}${endpoint}`,
    {
      headers: {
        "Content-Type": "application/json",
      },
      ...options,
    }
  );

  if (!response.ok) {
    throw new Error("API Error");
  }

  return response.json();
};