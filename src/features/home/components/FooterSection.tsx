import bowl from "../../../Assets/foodbowl.png";
import logo from "../../../Assets/chlog.png";
import Footerbgimg from "../../../Assets/Footerbgimg.png";
import Bowlimg from "../../../Assets/bowlleft.png";
import Bowlrghtimg from "../../../Assets/bowlright.png";

import handLeft from "../../../Assets/lefthand.png";
import handRight from "../../../Assets/handright.png";

export default function FooterSection() {
  return (
    <footer
      className="text-white pt-24 relative overflow-hidden"
      style={{
        backgroundImage: `url(${Footerbgimg})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >

      {/* CTA SECTION */}
      <div className="text-center relative z-20">

        <p className="tracking-[6px] text-[28px] font-semibold text-montserrat uppercase">
            Fuel Your Fitness With Daily
          </p>

         <div className="flex items-center justify-center gap-6 mb-4">

          <div className="h-[4px] w-[280px] bg-white/70 relative">
            <span className="absolute right-[-6px] top-[-3px] w-3 h-3 bg-white rounded-full"></span>
          </div>

          <h1 className="text-[70px] font-montserrat font-bold text-yellow-400">
          HEALTHY BOWLS
        </h1>

          <div className="h-[4px] w-[280px] bg-white/70 relative">
            <span className="absolute left-[-6px] top-[-3px] w-3 h-3 bg-white rounded-full"></span>
          </div>

        </div>

        

        <button className="mt-6 bg-black px-8 py-3 rounded-full flex items-center gap-2 mx-auto">
          Subscribe Now →
        </button>


        {/* PLATE + HANDS */}
        <div className="relative flex justify-center items-center mt-16">

          {/* LEFT HAND */}
          <img
            src={handLeft}
            className="absolute -left-[-800px] w-[760px] mt-[130px] z-10"
          />

          {/* ROTATING BOWL */}
          <img
            src={bowl}
            className="w-[260px] animate-spin-slow relative z-20"
          />

          {/* RIGHT HAND */}
          <img
            src={handRight}
            className="absolute -right-[-780px] w-[760px] mt-[130px] z-10"
          />

        </div>

      </div>


      {/* BOTTOM CORNER BOWLS */}
      <img
        src={Bowlimg}
        className="absolute bottom-[440px] left-0 w-[340px] "
      />

      <img
        src={Bowlrghtimg}
        className="absolute bottom-[440px] right-0 w-[340px] z-10"
      />


      {/* FOOTER CONTENT */}
      <div className="bg-white text-black rounded-t-3xl mt-24 px-10 py-16 relative z-20">

        <div className="grid grid-cols-4 gap-10 max-w-7xl mx-auto">

          <div>
            <img src={logo} className="w-12 mb-4" />
            <p className="text-gray-600">Fuel. Style. Connect.</p>
          </div>

          <div>
            <h4 className="font-semibold text-red-500 mb-4">Quick links</h4>
            <ul className="space-y-2 text-gray-600">
              <li>Home</li>
              <li>Food</li>
              <li>Fashion</li>
              <li>Events</li>
              <li>About Us</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-red-500 mb-4">Support</h4>
            <ul className="space-y-2 text-gray-600">
              <li>Help center</li>
              <li>FAQs</li>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-red-500 mb-4">
              Connect with Us
            </h4>
            <ul className="space-y-2 text-gray-600">
              <li>Instagram</li>
              <li>YouTube</li>
              <li>LinkedIn</li>
              <li>X (Twitter)</li>
            </ul>
          </div>

        </div>


        {/* NEWSLETTER */}
        <div className="max-w-7xl mx-auto mt-14 flex items-center justify-between border-t pt-10">

          <div>
            <h3 className="text-red-500 font-semibold text-lg">
              Newsletter Signup
            </h3>

            <p className="text-gray-500 text-sm">
              Get exclusive updates on new collections and wellness tips.
            </p>
          </div>

          <div className="flex bg-gray-100 rounded-full overflow-hidden">

            <input
              type="email"
              placeholder="Email address..."
              className="px-6 py-3 bg-transparent outline-none"
            />

            <button className="bg-red-500 text-white px-6">
              →
            </button>

          </div>

        </div>

      </div>

    </footer>
  );
}