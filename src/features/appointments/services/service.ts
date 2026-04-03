export interface Service {
  id: number;
  category: string;
  title: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  tag?: string;
  image: string;
}