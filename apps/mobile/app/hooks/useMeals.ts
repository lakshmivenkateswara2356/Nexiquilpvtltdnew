import { useQuery } from "@tanstack/react-query";
import { getSubscriptionPlans } from "../api/mealsApi";

export const useMeals = () => {
  return useQuery({
    queryKey: ["meals"],
    queryFn: getSubscriptionPlans,
  });
};