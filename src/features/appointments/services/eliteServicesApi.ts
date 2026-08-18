// src/features/home/services/eliteServicesApi.ts

import { getHomeData } from "../../../core/api/homeApi";

export interface EliteService {
  id: string;
  title: string;
  image: string;
  profileImage: string;
  category: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  isActive: boolean;
  meetingTypes: string[];
}

export const getEliteServices = async (): Promise<
  EliteService[]
> => {
  try {
    const homeData = await getHomeData();

    const serviceArray =
      homeData?.discoverySections
        ?.eliteServices || [];

    return serviceArray.map(
      (item: any, index: number) => ({
        id: String(
          item.serviceId || index
        ),

        title:
          item.serviceName || "",

        image:
          item.primaryImageUrl || "",

        profileImage:
          item.primaryImageUrl ||
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",

        category:
          item.categoryName ||
          "Elite",

        name:
          item.businessName ||
          "Unknown",

        location:
          item.location ||
          (item.distanceInKm
            ? `${item.distanceInKm} km`
            : item.subCategoryName ||
              "N/A"),

        price:
          item.minPrice || 0,

        rating:
          item.averageRating || 0,

        isActive:
          item.isInstant ?? true,

        meetingTypes:
          item.serviceModes || [
            "ONLINE",
          ],
      })
    );
  } catch (error) {
    console.error(
      "ELITE SERVICES ERROR:",
      error
    );

    return [];
  }
};