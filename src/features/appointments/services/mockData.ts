// mockData.ts
import Fashonn from "../../../Assets/Appointment/realestaecard.png";
import Barber from "../../../Assets/Appointment/barbercard.png";
import Helth from "../../../Assets/Appointment/doctorcard.png";
import Bride from "../../../Assets/Appointment/bridecard.png";

export const mockEvents = [
  {
    id: "1",
    category: "Fashion",
    title: "Wellness Weekend Retreat",
    location: "Jaipur, Rajasthan",
    tickets: 6,
    price: 2700,
    images: [
      Fashonn,
      Fashonn,
    ],
  },
  {
    id: "2",
    category: "Fashion",
    title: "Barber Styling Event",
    location: "Mumbai, India",
    tickets: 4,
    price: 1500,
    images: [
      Barber,
      Barber,
    ],
  },
];

export const mockServices = [
  {
    id: "1",
    category: "Health",
    title: "General Health Checkup",
    provider: "Dr. Priya Sharma",
    rating: 4.8,
    reviews: 347,
    price: 500,
    type: "In-person",
    location: "Banjara Hills, Hyderabad",
    image: Helth,
    avatar: Fashonn, // ✅ NEW
  },
  {
    id: "2",
    category: "Home",
    title: "Electrical Services",
    provider: "K. Ashok Kumar",
    rating: 4.8,
    reviews: 347,
    price: 500,
    type: "Home-visit",
    location: "Banjara Hills, Hyderabad",
    image: Fashonn,
    avatar: Bride, // ✅ NEW
  },
];


// services/types.ts

export interface Service {
  id: number;
  title: string;
  providerName: string;
  category: string;
  location: string;
  price: number;
  rating: number;
  image: string;
  avatar: string;
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
}


export const getBookingConfirmation = async (
  selectedDate: Date,
  selectedSlot: string,
  meetingType: string
) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        data: {
          doctor: {
            name: "Priya Sharma",
            role: "Senior Legal Advisor",
            specialization: "Corporate Law Specialist",
            image:
              "https://images.unsplash.com/photo-1580489944761-15a19d654956",
          },
          booking: {
            date: selectedDate,
            slot: selectedSlot,
            meetingType: meetingType,
            location: "Banjara Hills",
            referenceId:
              "DJ-BK-" +
              new Date().getFullYear() +
              "-" +
              Math.floor(1000 + Math.random() * 9000),
          },
        },
      });
    }, 600);
  });
};



export const supportConversation = {
  lawyer: {
    name: "Priya Sharma",
    role: "Senior Legal Advisor",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956",
  },

  issues: [
    {
      id: "technical",
      label: "Technical Issue",
      answer:
        "If you're facing technical issues, please try refreshing the page or clearing your browser cache."
    },
    {
      id: "payment",
      label: "Payment Related",
      answer:
        "Payment issues usually resolve within a few minutes. Please check your bank statement or retry the payment."
    },
    {
      id: "appointment",
      label: "Appointment Issue",
      answer:
        "If your appointment time needs to be changed, you can reschedule it from the dashboard."
    },
    {
      id: "feedback",
      label: "Feedback",
      answer:
        "Thank you for your feedback. I’ll make sure our team receives your suggestion."
    }
  ]
};




