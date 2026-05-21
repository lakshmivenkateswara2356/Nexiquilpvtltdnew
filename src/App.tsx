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

        {/* OLD ROUTE SUPPORT */}

        <Route
          path="/Business"
          element={<Businessprofile />}
        />

        {/* NEW DYNAMIC ROUTE */}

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