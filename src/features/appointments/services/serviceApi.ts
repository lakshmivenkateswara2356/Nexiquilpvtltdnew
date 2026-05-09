import { Service } from "../services/service";
import Electricimg from "../../../Assets/Appointment/electrical.png";
import Barber from "../../../Assets/Appointment/barbercard.png";
import Fashion from "../../../Assets/Appointment/fashion.png";
import Lawyer from "../../../Assets/Appointment/lawyercard.png";

export const getServices = async (): Promise<Service[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          category: "Beauty",
          title: "BARBER SHOP",
          name: "Beautician Services Pro",
          location: "Banjara Hills, Hyderabad",
          price: 500,
          rating: 4.7,
          meetingTypes: ["Home Visit", "Salon Visit"],
          image: Barber,
        },
        {
          id: 2,
          category: "Home",
          title: "Electrical Services",
          name: "Electrician",
          location: "Hyderabad",
          price: 500,
          rating: 4.5,
          meetingTypes: ["Home Visit"],
          image: Electricimg,
        },
        {
          id: 3,
          category: "Health",
          title: "General Health Checkup",
          name: "Doctor Consultation Advanced",
          location: "Hyderabad",
          price: 500,
          rating: 4.8,
          meetingTypes: ["Virtual","Video Call","Home Visit", ],
          image: Fashion,
        },
        {
          id: 4,
          category: "Tech",
          title: "Technical Services",
          name: "Engineer",
          location: "Hyderabad",
          price: 500,
          rating: 4.6,
          meetingTypes: ["Virtual","Home Visit", ],
          image: Lawyer,
        },
        {
          id: 5,
          category: "Tech",
          title: "Technical Services",
          name: "Senior Engineer Expert Services",
          location: "Hyderabad",
          price: 500,
          rating: 4.6,
          meetingTypes: ["Virtual","Home Visit", "Video Call"],
          image: Lawyer,
        },
      ]);
    }, 400);
  });
};