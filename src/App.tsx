import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../src/features/home/Home";
import AuthPage from "../src/features/auth/components/AuthModal";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Login / Register Page */}
        <Route path="/auth" element={<AuthPage/>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;