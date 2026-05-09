import { Service } from "../services/serviece";



export const getServices = async (): Promise<Service[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          category: "Beauty",
          title: "BARBER SHOP",
          name: "Beautician",
          location: "Banjara Hills, Hyderabad",
          price: 500,
          rating: 4.7,
          tag: "Home-visit",
          image:
             require("../../assets/images/coloryhivimgs/appointments/barbercard.png"),
        },
        {
          id: 2,
          category: "Home",
          title: "Electrical Services",
          name: "Electrician",
          location: "Hyderabad",
          price: 500,
          rating: 4.5,
          image:
            require("../../assets/images/coloryhivimgs/appointments/barbercard.png"),
        },
        {
          id: 3,
          category: "Health",
          title: "General Health Checkup",
          name: "Doctor",
          location: "Hyderabad",
          price: 500,
          rating: 4.8,
          image:
           require("../../assets/images/coloryhivimgs/appointments/barbercard.png"),
        },
        {
          id: 4,
          category: "Tech",
          title: "Technical Services",
          name: "Engineer",
          location: "Hyderabad",
          price: 500,
          rating: 4.6,
          image:
           require("../../assets/images/coloryhivimgs/appointments/barbercard.png"),
        },
        {
          id: 5,
          category: "Tech",
          title: "Technical Services",
          name: "Engineer",
          location: "Hyderabad",
          price: 500,
          rating: 4.6,
          image:
            require("../../assets/images/coloryhivimgs/appointments/barbercard.png"),
            
        },
      ]);
    }, 400);
  });
};