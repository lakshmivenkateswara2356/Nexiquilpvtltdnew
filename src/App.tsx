import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

/* HOME */
import Home from "../src/features/home/Home";
import AuthPage from "../src/features/auth/components/AuthModal";
import FoodHome from "../src/features/home/pages/Food";

/* APPOINTMENTS */
import Appointment from "../src/features/home/pages/Appointmentpage";
import Businessprofile from "../src/features/appointments/components/Businessprofile";
import Paymentdetals from "../src/features/appointments/components/Paymment";
import Bookingconfom from "../src/features/appointments/components/ConfirmBooking";

/* EVENTS */
import Events from "../src/features/events/components/Eventshero";

/* FOOD */
import RestaurantDetails from "../src/features/food/components/RestaurantDetails";
import CartPage from "../src/features/food/components/CartPage";
import ProductDetailsPage from "../src/features/food/pages/ProductDetailsPage";
import CheckoutFlow from "../src/features/food/components/CheckoutFlow";

/* SUBSCRIPTION FLOW */
import SubscriptionPlanDetails from "../src/features/food/components/PlanDetailsPage";
import SubscriptionPersonalization from "../src/features/food/components/SubscriptionPersonalization";
import MealSelectionPage from "../src/features/food/components/MealSelectionPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* FOOD HOME */}
        <Route
          path="/foodpage"
          element={<FoodHome />}
        />

        {/* =======================
            SUBSCRIPTION FLOW
        ======================= */}

        {/* PLAN DETAILS */}
        <Route
          path="/subscription-plan/:id"
          element={<SubscriptionPlanDetails />}
        />

        {/* PERSONALIZATION */}
        <Route
          path="/subscription-plan/:id/personalize"
          element={<SubscriptionPersonalization />}
        />

        {/* MEAL SELECTION */}
        <Route
          path="/subscription-plan/:id/meal-selection"
          element={<MealSelectionPage />}
        />

        {/* =======================
            FOOD
        ======================= */}

        <Route
          path="/restaurant/:id"
          element={<RestaurantDetails />}
        />

        <Route
          path="/product/:id"
          element={<ProductDetailsPage />}
        />

        <Route
          path="/cart"
          element={<CartPage />}
        />

        <Route
          path="/checkout"
          element={<CheckoutFlow />}
        />

        {/* =======================
            APPOINTMENTS
        ======================= */}

        <Route
          path="/Appointments"
          element={<Appointment />}
        />

        <Route
          path="/Payment-details"
          element={<Paymentdetals />}
        />

        <Route
          path="/Business"
          element={<Businessprofile />}
        />

        <Route
          path="/Business/:id"
          element={<Businessprofile />}
        />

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