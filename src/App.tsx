import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "../src/features/home/Home";

import AuthPage from "../src/features/auth/components/AuthModal";

import FoodHome from "../src/features/home/pages/Food";

import Appointment from "../src/features/home/pages/Appointmentpage";

import Businessprofile from "../src/features/appointments/components/Businessprofile";

import Paymentdetals from "../src/features/appointments/components/Paymment";

import Bookingconfom from "../src/features/appointments/components/ConfirmBooking";

import Events from "../src/features/events/components/Eventshero";

/* FOOD ROUTES */
import RestaurantDetails from "../src/features/food/components/RestaurantDetails";
import CartPage from "../src/features/food/components/CartPage";
import ProductDetailsPage from "../src/features/food/pages/ProductDetailsPage";

/* CHECKOUT */
import CheckoutFlow from "../src/features/food/components/CheckoutFlow";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* FOOD */}
        <Route
          path="/foodpage"
          element={<FoodHome />}
        />

        {/* RESTAURANT DETAILS */}
        <Route
          path="/restaurant/:id"
          element={<RestaurantDetails />}
        />

        {/* PRODUCT DETAILS */}
        <Route
          path="/product/:id"
          element={<ProductDetailsPage />}
        />

        {/* CART */}
        <Route
          path="/cart"
          element={<CartPage />}
        />

        {/* CHECKOUT FLOW */}
        <Route
          path="/checkout"
          element={<CheckoutFlow />}
        />

        {/* APPOINTMENTS */}
        <Route
          path="/Appointments"
          element={<Appointment />}
        />

        {/* PAYMENT */}
        <Route
          path="/Payment-details"
          element={<Paymentdetals />}
        />

        {/* BUSINESS PROFILE */}
        <Route
          path="/Business"
          element={<Businessprofile />}
        />

        <Route
          path="/Business/:id"
          element={<Businessprofile />}
        />

        {/* BOOKING */}
        <Route
          path="/Booking-conform"
          element={<Bookingconfom />}
        />

        {/* EVENTS */}
        <Route
          path="/Events"
          element={<Events />}
        />

        {/* AUTH */}
        <Route
          path="/auth"
          element={<AuthPage close={() => {}} />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;