import { BrowserRouter, Routes, Route } from "react-router-dom";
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

        {/* Home */}
        <Route path="/" element={<Home />} />
        <Route path="/foodpage" element={<FoodHome/>}/>   
        <Route path="/Appointments" element={<Appointment/>}/>  
        <Route path="/Payment-details" element={<Paymentdetals/>}/>
        <Route path="/Business" element={<Businessprofile/>}/> 
        <Route path="/Booking-conform" element={ <Bookingconfom/> }/> 
        <Route path="/Events" element={ <Events/> }/> 
       
            {/* Login / Register Page */}
        <Route path="/auth" element={<AuthPage/>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;