// src/core/api/homeApi.ts

import axiosClient from "./axiosClient";
import { APPOINTMENTS } from "./apiConstants";

export const fallbackHomeData = {
  myUpcomingBookings: [],
  discoverySections: {
    eliteServices: [
      {
        serviceId: "1",
        serviceName: "Legal Consultation & Corporate Law",
        shortDescription: "Expert legal advisory and representation",
        businessName: "Sharma Legal Chamber",
        businessId: "biz-law-1",
        categoryName: "Legal Services",
        subCategoryName: "Lawyer",
        serviceModes: ["IN_PERSON", "VIRTUAL"],
        minPrice: 500,
        maxPrice: 1500,
        primaryImageUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
        averageRating: 4.9,
        reviewCount: 128,
        likeCount: 450,
        isInstant: true,
        distanceInKm: 1.5,
      },
      {
        serviceId: "2",
        serviceName: "Fullstack Architecture & Dev",
        shortDescription: "Custom web & mobile software development",
        businessName: "Apex Software Labs",
        businessId: "biz-tech-1",
        categoryName: "Technology",
        subCategoryName: "Software",
        serviceModes: ["VIRTUAL"],
        minPrice: 800,
        maxPrice: 3000,
        primaryImageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
        averageRating: 4.8,
        reviewCount: 96,
        likeCount: 320,
        isInstant: true,
        distanceInKm: 2.8,
      },
      {
        serviceId: "3",
        serviceName: "General Health & Medical Diagnostics",
        shortDescription: "Comprehensive health checkups and advice",
        businessName: "CarePlus Medical Center",
        businessId: "biz-health-1",
        categoryName: "Medical",
        subCategoryName: "Doctor",
        serviceModes: ["IN_PERSON", "VIRTUAL"],
        minPrice: 400,
        maxPrice: 1200,
        primaryImageUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
        averageRating: 4.7,
        reviewCount: 215,
        likeCount: 580,
        isInstant: true,
        distanceInKm: 3.2,
      },
      {
        serviceId: "4",
        serviceName: "Personal Fitness & Workout Coaching",
        shortDescription: "Customized workout sessions and nutrition",
        businessName: "FitLife Studio",
        businessId: "biz-fit-1",
        categoryName: "Fitness",
        subCategoryName: "Trainer",
        serviceModes: ["IN_PERSON"],
        minPrice: 600,
        maxPrice: 2000,
        primaryImageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
        averageRating: 4.8,
        reviewCount: 154,
        likeCount: 410,
        isInstant: true,
        distanceInKm: 2.1,
      }
    ],
    servicesNearYou: [
      {
        serviceId: "101",
        serviceName: "Legal Consultation",
        businessName: "Advocate Sharma",
        categoryName: "Legal",
        subCategoryName: "Lawyer",
        serviceModes: ["IN_PERSON", "VIRTUAL"],
        minPrice: 500,
        location: "Jaipur, Rajasthan",
        distanceInKm: 1.2,
        primaryImageUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80",
        averageRating: 4.9,
      },
      {
        serviceId: "102",
        serviceName: "General Medical Practice",
        businessName: "City Wellness Clinic",
        categoryName: "Medical",
        subCategoryName: "Doctor",
        serviceModes: ["IN_PERSON"],
        minPrice: 600,
        location: "Jaipur, Rajasthan",
        distanceInKm: 2.0,
        primaryImageUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
        averageRating: 4.7,
      }
    ],
    topPicks: [
      {
        serviceId: "201",
        serviceName: "Software Engineering & Dev",
        businessName: "Apex Software Labs",
        categoryName: "Technology",
        subCategoryName: "Software",
        serviceModes: ["VIRTUAL"],
        minPrice: 400,
        location: "Jaipur, Rajasthan",
        distanceInKm: 3.5,
        primaryImageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80",
        averageRating: 4.9,
      },
      {
        serviceId: "202",
        serviceName: "Cardiology & Diagnostics",
        businessName: "Metro Heart Care",
        categoryName: "Medical",
        subCategoryName: "Doctor",
        serviceModes: ["IN_PERSON", "VIRTUAL"],
        minPrice: 450,
        location: "Jaipur, Rajasthan",
        distanceInKm: 4.1,
        primaryImageUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80",
        averageRating: 4.8,
      }
    ],
    newRegistrations: []
  }
};

export const getHomeData = async () => {
  try {
    const response = await axiosClient.get(APPOINTMENTS.HOME);
    if (response.data && response.data.discoverySections) {
      return response.data;
    }
    return fallbackHomeData;
  } catch (error) {
    console.warn("HOME API WARNING (using structured fallback data):", error);
    return fallbackHomeData;
  }
};