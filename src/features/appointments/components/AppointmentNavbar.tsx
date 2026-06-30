import { Search } from "lucide-react";
import { useState } from "react";
import AuthModal from "../../auth/components/AuthModal";
import CompLogo from "../../../Assets/companylogo/caloryhivlogo.png";
import Accountimg from "../../../Assets/accountprofile.png";
import { useAuth } from "../../../core/Context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [openAuth, setOpenAuth] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // ✅ FIX: use token as source of truth
  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;

  const handleLogout = async () => {
    try {
      await logout();
      localStorage.removeItem("token"); // important
      localStorage.removeItem("refreshToken");
      navigate("/");
    } catch (err) {
      console.log("Logout error", err);
    }
  };

  return (
    <>
      <nav className="absolute top-6 w-full flex justify-center z-50">
        <div
          className="
            relative
            flex items-center justify-between
            w-[90%] max-w-6xl
            rounded-full
            px-5 md:px-6
            h-[70px]
            bg-white/30
            backdrop-blur-[20px]
            border border-white/40
            shadow-[0_8px_30px_rgba(0,0,0,0.12)]
          "
        >
          {/* LOGO */}
          <div className="flex items-center shrink-0">
            <img
              src={CompLogo}
              alt="Company Logo"
              className="h-[105px] w-auto object-contain"
            />
          </div>

          {/* CENTER SEARCH */}
          <div
            className="
              hidden md:flex
              absolute left-1/2 -translate-x-1/2
              items-center
              bg-white/80 backdrop-blur-md
              rounded-full h-[44px]
              px-4 w-[420px]
              border border-gray-200 shadow-sm
            "
          >
            <input
              type="text"
              placeholder="Search here..."
              className="flex-1 text-sm outline-none bg-transparent text-gray-700 placeholder:text-gray-500"
            />
            <Search size={18} className="text-gray-600" />
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-3 ml-auto">

            {/* MOBILE SEARCH */}
            <button className="md:hidden w-11 h-11 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-md border border-gray-200 shadow-sm">
              <Search size={18} className="text-gray-700" />
            </button>

            {/* AUTH UI */}
            {isLoggedIn ? (
              <div className="flex items-center gap-3">
                {/* PROFILE */}
                <button
                  className="w-11 h-11 rounded-full bg-white/80 backdrop-blur-md border border-gray-200 overflow-hidden shadow-sm flex items-center justify-center"
                >
                  <img
                    src={Accountimg}
                    alt="Profile"
                    className="w-7 h-7 object-cover rounded-full"
                  />
                </button>

                {/* LOGOUT */}
                <button
                  onClick={handleLogout}
                  className="hidden sm:flex items-center justify-center h-11 px-5 rounded-full bg-red-500 hover:bg-red-600 text-white text-sm font-medium shadow-md transition-all"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => setOpenAuth(true)}
                className="
                  hidden sm:flex
                  items-center justify-center
                  h-11 px-6
                  rounded-full
                  bg-[#2D9CDB]
                  hover:bg-[#2387c2]
                  text-white text-sm font-medium
                  shadow-md transition-all duration-300
                "
              >
                Log In
              </button>
            )}
          </div>
        </div>
      </nav>

      {openAuth && <AuthModal close={() => setOpenAuth(false)} />}
    </>
  );
}