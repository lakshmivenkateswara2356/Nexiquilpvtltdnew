export interface Category {
  id: number;
  name: string;
  image: string;
}

export interface Restaurant {
  id: number;
  name: string;
  image: string;
  rating: number;
  location: string;
  deliveryTime: string;
}

export interface TopPickup {
  id: number;
  name: string;
  image: string;
  rating: number;
}