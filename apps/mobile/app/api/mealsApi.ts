import { subscriptionPlans } from "../constants/dummyMeals";

export const getSubscriptionPlans = async () => {
  await new Promise((res) => setTimeout(res, 600));

  return subscriptionPlans;
};