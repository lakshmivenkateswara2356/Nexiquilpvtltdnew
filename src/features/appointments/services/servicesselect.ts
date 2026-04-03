export interface Service {
  id: number;
  title: string;
  short: string;
  full: string;
  price: number;
}

const dummyServices: Service[] = [
  {
    id: 1,
    title: "Corporate Law",
    short: "Mergers, compliance & governance",
    full: "We provide end-to-end corporate legal solutions including mergers & acquisitions, regulatory compliance, corporate structuring, and governance frameworks tailored to businesses of all sizes.",
    price: 85,
  },
  {
    id: 2,
    title: "Family Law",
    short: "Divorce, custody & settlements",
    full: "Handling sensitive family matters including divorce, alimony, child custody, and dispute resolution with a client-first empathetic approach.",
    price: 85,
  },
  {
    id: 3,
    title: "Criminal Defense",
    short: "Litigation & legal protection",
    full: "Expert representation in criminal cases, white-collar crimes, and civil liberties protection with strategic defense planning.",
    price: 85,
  },
  {
    id: 4,
    title: "IP Law",
    short: "Patents & trademarks",
    full: "Protect your intellectual property with our patent filing, trademark registration, and IP litigation services.",
    price: 85,
  },
];

// simulate backend delay
export const fetchServices = async (): Promise<Service[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(dummyServices);
    }, 500);
  });
};