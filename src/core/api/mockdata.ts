import pizzaImg from "../../Assets/Foodsectionimage/pizza.png";
import burgerImg from "../../Assets/Foodsectionimage/burger.png";
import biryaniImg from "../../Assets/Foodsectionimage/biriyani.png";
import rollsImg from "../../Assets/Foodsectionimage/roles.png";
import Pizza3 from "../../Assets/Foodsectionimage/pizza (2).png";

export const categories = [
  {
    id: 1,
    name: "Pizza",
    image: pizzaImg,
  },
  {
    id: 2,
    name: "Biryani",
    image: biryaniImg,
  },
  {
    id: 3,
    name: "Burger",
    image: burgerImg,
  },
  {
    id: 4,
    name: "Rolls",
    image: rollsImg,
  },
];

export const nearYouRestaurants = [
  {
    id: 1,
    name: "Fitfuel Kitchen",
    image: Pizza3,
    rating: 4.8,
    location: "Greater kailash",
    deliveryTime: "20-25 mins",
  },
  {
    id: 2,
    name: "Fitfuel Kitchen",
    image: Pizza3,
    rating: 4.8,
    location: "Greater kailash",
    deliveryTime: "20-25 mins",
  },
  {
    id: 3,
    restaurantId: 3,

    name: "Turkey Sandwich",

    image: "/images/turkey.jpg",

    price: 350,

    type: "instant",

    rating: 4.8,

    description:
      "Fresh turkey sandwich",
  },
];

export const topPickupRestaurants = [
  {
    id: 11,
    name: "Fitfuel Kitchen",
    image: Pizza3,
    rating: 4.8,
    location: "Greater kailash",
    deliveryTime: "20-25 mins",
  },
];