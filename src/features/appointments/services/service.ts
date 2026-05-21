export interface Service {
  id: number;
  category: string;
  title: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  meetingTypes?: string[] | string;
  meetingType?: string;
  tags?: string[] | string;
  tag?: string;
  image: string;
  isActive?: boolean;
}