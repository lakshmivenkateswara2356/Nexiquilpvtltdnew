import { ImageSourcePropType } from "react-native";

export interface Service {
  id: number;
  category: string;
  title: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  tag?: string;
  image: ImageSourcePropType; // ✅ FIXED
}