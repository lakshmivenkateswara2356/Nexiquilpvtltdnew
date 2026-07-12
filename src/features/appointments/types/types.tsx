export interface Event {
  id: string;
  category: string;
  title: string;
  location: string;
  tickets: number;
  price: number;
  images: string[];
}

// Service interface is the canonical definition in ../services/service.ts
// Import from there: import { Service } from "../services/service";