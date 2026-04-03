export interface Event {
  id: string;
  category: string;
  title: string;
  location: string;
  tickets: number;
  price: number;
  images: string[];
}

export interface Service {
  id: string;
  category: string;
  title: string;
  provider: string;
  rating: number;
  reviews: number;
  price: number;
  type: "In-person" | "Home-visit";
  location: string;
  image: string;
}