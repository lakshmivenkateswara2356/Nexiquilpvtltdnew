export async function getBusinessProfile() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: "lawyer-001",
        businessName: "Attorney & Law Services",
        ownerName: "Lawyer Priya Sharma",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956",
        rating: 4.5,
        reviews: 347,
        bookings: 460,
        experience: "3Yrs",
        response: "Fast",
        active: true,
        services: {
          phone: true,
          virtual: true,
          inPerson: true,
        },
      });
    }, 400);
  });
}