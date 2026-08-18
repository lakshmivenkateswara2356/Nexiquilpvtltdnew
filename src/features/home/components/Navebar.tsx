import { Search, ShoppingCart } from "lucide-react";
import { useState } from "react";
import AuthModal from "../../auth/components/AuthModal";
import CompLogo from "../../../Assets/companylogo/caloryhivlogo.png";
import Accountimg from "../../../Assets/accountprofile.png";

export default function Navbar() {
  const [openAuth, setOpenAuth] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  return (
    <>
      <nav className="absolute top-6 w-full flex justify-center z-50">
        <div
          className="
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
          <img
            src={CompLogo}
            alt="Company Logo"
            className="w-[130px] sm:w-[170px] md:w-[210px] object-contain"
          />

          {/* RIGHT */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* MOBILE SEARCH TOGGLE */}
            <button
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              className="
                md:hidden
                w-9 h-9 sm:w-11 sm:h-11
                flex items-center justify-center
                rounded-full
                bg-white/80
                backdrop-blur-md
                border border-gray-200
                shadow-sm
              "
            >
              <Search size={16} className="text-gray-700 sm:w-[18px]" />
            </button>

            {/* DESKTOP SEARCH */}
            <div
              className="
                hidden md:flex
                items-center
                bg-white/80
                backdrop-blur-md
                rounded-full
                h-[44px]
                px-4
                w-[260px]
                border border-gray-200
                shadow-sm
              "
            >
              <input
                type="text"
                placeholder="Search here..."
                className="
                  flex-1
                  text-sm
                  outline-none
                  bg-transparent
                  text-gray-700
                  placeholder:text-gray-500
                "
              />

              <Search size={18} className="text-gray-600" />
            </div>

            {/* PROFILE */}
            <button
              className="
                w-9 h-9 sm:w-11 sm:h-11
                rounded-full
                bg-white/80
                backdrop-blur-md
                border border-gray-200
                overflow-hidden
                shadow-sm
                flex items-center justify-center
              "
            >
              <img
                src={Accountimg}
                alt="Profile"
                className="w-6 h-6 sm:w-7 sm:h-7 object-cover rounded-full"
              />
            </button>

            {/* CART */}
            <div className="relative">
              <button
                className="
                  w-9 h-9 sm:w-11 sm:h-11
                  flex items-center justify-center
                  rounded-full
                  bg-white/80
                  backdrop-blur-md
                  border border-gray-200
                  shadow-sm
                "
              >
                <ShoppingCart size={16} className="text-gray-700 sm:w-[18px]" />
              </button>

              <span
                className="
                  absolute -top-1 -right-1
                  bg-red-500
                  text-white
                  text-[10px]
                  w-4 h-4 sm:w-5 sm:h-5
                  flex items-center justify-center
                  rounded-full
                  font-semibold
                  shadow
                "
              >
                3
              </span>
            </div>

            {/* LOGIN */}
            <button
              onClick={() => setOpenAuth(true)}
              className="
                flex
                items-center justify-center
                h-9 sm:h-11
                px-3 sm:px-6
                rounded-full
                bg-[#2D9CDB]
                hover:bg-[#2387c2]
                text-white
                text-xs sm:text-sm
                font-medium
                shadow-md
                transition-all duration-300
              "
            >
              Log In
            </button>
          </div>
        </div>

        {/* MOBILE SEARCH OVERLAY */}
        {showMobileSearch && (
          <div className="absolute top-[80px] w-[90%] max-w-md bg-white/95 backdrop-blur-xl border border-gray-200 shadow-xl rounded-2xl p-3 flex items-center gap-2 md:hidden animate-slideDown">
            <input
              type="text"
              placeholder="Search here..."
              autoFocus
              className="flex-1 text-sm outline-none bg-transparent text-gray-800 px-2"
            />
            <button
              onClick={() => setShowMobileSearch(false)}
              className="text-xs bg-gray-200 text-gray-700 px-3 py-1.5 rounded-full font-medium"
            >
              Close
            </button>
          </div>
        )}
      </nav>

      {openAuth && <AuthModal close={() => setOpenAuth(false)} />}
    </>
  );
}