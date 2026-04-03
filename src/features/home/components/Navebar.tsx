import { Search, ShoppingCart } from "lucide-react";
import { useState } from "react";
import AuthModal from "../../auth/components/AuthModal";
import CompLogo from "../../../Assets/companylogo/caloryhivlogo.png";
import Accountimg from "../../../Assets/accountprofile.png";

export default function Navbar() {
  const [openAuth, setOpenAuth] = useState(false);

  return (
    <>
      <nav className="absolute top-6 w-full flex justify-center z-50">

        <div className="
          flex items-center justify-between 
          w-[90%] max-w-6xl
          rounded-full px-4 md:px-6 py-2
          bg-white/90 md:bg-transparent backdrop-blur-md md:backdrop-blur-0
          shadow-md md:shadow-lg
        ">

          {/* LOGO */}
          <img src={CompLogo} className="h-7 md:h-8" />

          {/* RIGHT */}
          <div className="flex items-center gap-2 md:gap-3">

            {/* MOBILE SEARCH */}
            <button className="md:hidden w-8 h-8 flex items-center justify-center rounded-full bg-white border">
              <Search size={16} />
            </button>

            {/* DESKTOP SEARCH */}
            <div className="hidden md:flex items-center bg-white rounded-full h-[40px] px-4 w-[240px] shadow-inner">
              <input
                type="text"
                placeholder="Search here..."
                className="flex-1 text-sm outline-none bg-transparent"
              />
              <Search size={16} />
            </div>

            {/* PROFILE */}
            <button className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-white border overflow-hidden">
              <img src={Accountimg} />
            </button>

            {/* CART */}
            <div className="relative">
              <button className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center rounded-full bg-white border">
                <ShoppingCart size={16} />
              </button>

              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                3
              </span>
            </div>

            {/* LOGIN */}
            <button
              onClick={() => setOpenAuth(true)}
              className="hidden sm:block bg-[#2D9CDB] text-white px-4 md:px-5 py-1.5 rounded-full text-xs md:text-sm shadow"
            >
              Log In
            </button>

          </div>

        </div>
      </nav>

      {openAuth && <AuthModal close={() => setOpenAuth(false)} />}
    </>
  );
}