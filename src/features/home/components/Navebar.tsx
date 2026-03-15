import { Search, ShoppingCart, Sun } from "lucide-react";
import { useState } from "react";
import AuthModal from "../../auth/components/AuthModal";
import CompLogo from "../../../Assets/companylogo/caloryhivlogo.png";
import contact from "../../../Assets/Icons/personicon.png"

export default function Navbar() {

  const [openAuth,setOpenAuth] = useState(false)

  return (
    <>
    
    <nav className="absolute top-6 w-full flex justify-center z-50">

      <div className="flex items-center justify-between w-[90%] max-w-6xl
      rounded-full px-6 py-2 shadow-lg">

        <div className="flex items-center">
          <img src={CompLogo} alt="CaloryHive Logo" className="h-8" />
        </div>

        <div className="flex items-center gap-3">

          <div className="hidden md:flex items-center bg-white rounded-full h-[40px] px-4 py-1.5 w-[240px] shadow-inner">
            <input
              type="text"
              placeholder="Search here..."
              className="flex-1 text-sm outline-none bg-transparent"
            />
            <Search size={16} className="text-gray-500" />
          </div>

          <button className="w-9 h-9 flex items-center justify-center rounded-full bg-white border shadow-sm">
            <Sun size={16} />
          </button>

          <div className="relative">
            <button className="w-9 h-9 flex items-center justify-center rounded-full bg-white border shadow-sm">
              <ShoppingCart size={16} />
            </button>

            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] 
            w-4 h-4 flex items-center justify-center rounded-full">
              3
            </span>
          </div>

          <button
          onClick={()=>setOpenAuth(true)}
          className="bg-[#2D9CDB] hover:bg-[#1e8ccc] text-white px-5 py-1.5 
          rounded-full text-sm font-medium shadow">
            Log In
          </button>

        </div>

      </div>
    </nav>

    {openAuth && <AuthModal close={()=>setOpenAuth(false)} />}

    </>
  );
}