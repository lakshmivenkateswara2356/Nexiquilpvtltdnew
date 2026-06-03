
import TurkeyImg from "../../Assets/Foodsectionimage/pizza (2).png";

export const products = [
  {
    id: 1,
    restaurantId: 1,
    name: "Turkey Sandwich",
    image: TurkeyImg,
    price: 350,
    type: "instant",
    rating: 4.8,
    description: "Fresh turkey sandwich",
  },

  {
    id: 2,
    restaurantId: 1,
    name: "Chicken Burger",
    image: TurkeyImg,
    price: 299,
    type: "instant",
    rating: 4.7,
    description: "Grilled chicken burger",
  },

  {
    id: 3,
    restaurantId: 1,
    name: "Protein Bowl",
    image: TurkeyImg,
    price: 420,
    type: "instant",
    rating: 4.9,
    description: "High protein healthy bowl",
  },

  {
    id: 4,
    restaurantId: 1,
    name: "1 Month Meal Plan",
    image: TurkeyImg,
    type: "subscription",
    rating: 4.9,
    description: "Healthy meal plan",
    subscriptionPlan: {
      duration: "1 Month",
      monthlyPrice: 4999,
      features: [
        "Daily Delivery",
        "Balanced Macros",
      ],
    },
  },

  {
    id: 5,
    restaurantId: 1,
    name: "3 Month Meal Plan",
    image: TurkeyImg,
    type: "subscription",
    rating: 4.9,
    description: "Long term fitness meal plan",
    subscriptionPlan: {
      duration: "3 Months",
      monthlyPrice: 4499,
      features: [
        "Daily Delivery",
        "Diet Consultation",
      ],
    },
  },
];