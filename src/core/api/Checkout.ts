export interface Address {
  firstName: string;
  lastName: string;
  fullAddress: string;
  street: string;
  zipCode: string;
  landmark: string;
  state: string;
  city: string;
}

export interface PaymentInfo {
  method: "visa" | "googlepay" | "cod" | "newcard";
  cardHolder?: string;
  cardNumber?: string;
  expiry?: string;
  cvv?: string;
}

export interface CheckoutData {
  address: Address;
  payment: PaymentInfo;
}