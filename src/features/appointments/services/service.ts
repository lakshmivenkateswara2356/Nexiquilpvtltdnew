export interface Service {
  id: number;
  category: string;
  title: string;
  name: string;
  location: string;
  price: number;
  rating: number;

  // ✅ NEW FIELD (fixes your error)
  meetingTypes?: string[];

  // optional old fallback
  tag?: string;

  image: string;
  isActive?: boolean;
}