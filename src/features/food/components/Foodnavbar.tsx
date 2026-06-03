import { Search, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthModal from "../../auth/components/AuthModal";
import CompLogo from "../../../Assets/companylogo/caloryhivlogo.png";
import Accountimg from "../../../Assets/accountprofile.png";

import { useCart } from "../../food/components/CartContext";

export default function Navbar() {
  const [openAuth, setOpenAuth] = useState(false);

  const navigate = useNavigate();

  const { totalItems } = useCart();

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
            className="w-[210px] md:w-[210px] object-contain cursor-pointer"
            onClick={() => navigate("/")}
          />

          {/* RIGHT */}
          <div className="flex items-center gap-3">

            {/* MOBILE SEARCH */}
            <button
              className="
                md:hidden
                w-11 h-11
                flex items-center justify-center
                rounded-full
                bg-white/80
                backdrop-blur-md
                border border-gray-200
                shadow-sm
              "
            >
              <Search
                size={18}
                className="text-gray-700"
              />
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

              <Search
                size={18}
                className="text-gray-600"
              />
            </div>

            {/* PROFILE */}
            <button
              className="
                w-11 h-11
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
                className="
                  w-7 h-7
                  object-cover
                  rounded-full
                "
              />
            </button>

            {/* CART */}
            <div className="relative">
              <button
                onClick={() =>
                  navigate("/cart")
                }
                className="
                  w-11 h-11
                  flex items-center justify-center
                  rounded-full
                  bg-white/80
                  backdrop-blur-md
                  border border-gray-200
                  shadow-sm
                "
              >
                <ShoppingCart
                  size={18}
                  className="text-gray-700"
                />
              </button>

              {totalItems > 0 && (
                <span
                  className="
                    absolute -top-1 -right-1
                    bg-red-500
                    text-white
                    text-[10px]
                    w-5 h-5
                    flex items-center justify-center
                    rounded-full
                    font-semibold
                    shadow
                  "
                >
                  {totalItems}
                </span>
              )}
            </div>

            {/* LOGIN */}
            <button
              onClick={() =>
                setOpenAuth(true)
              }
              className="
                hidden sm:flex
                items-center justify-center
                h-11
                px-6
                rounded-full
                bg-[#2D9CDB]
                hover:bg-[#2387c2]
                text-white
                text-sm
                font-medium
                shadow-md
                transition-all duration-300
              "
            >
              Log In
            </button>

          </div>
        </div>
      </nav>

      {openAuth && (
        <AuthModal
          close={() =>
            setOpenAuth(false)
          }
        />
      )}
    </>
  );
}