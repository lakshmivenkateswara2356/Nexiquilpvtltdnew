import logo from "../../../Assets/chlo.png";

export default function FooterSection() {
  return (
    <footer className="text-white  -pt-51 rounded-t-3xl relative overflow-hidden">

      <div className="bg-white text-black  mt-10 px-5 md:px-10 py-8 relative z-20">

        <div className="max-w-7xl mx-auto">

          {/* MOBILE: Logo + Newsletter */}
          <div className="block lg:hidden">

            <div className="mb-6">
              <img src={logo} className="w-10 mb-2" />
              <p className="text-gray-600 text-sm">
                Fuel. Style. Connect.
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-red-500 font-semibold text-base mb-1">
                Newsletter Signup
              </h3>

              <p className="text-gray-500 text-xs mb-3">
                Get exclusive updates on new collections, wellness tips, and upcoming events.
              </p>

              <div className="flex bg-gray-100 rounded-full overflow-hidden">
                <input
                  type="email"
                  placeholder="Enter Email"
                  className="flex-1 px-4 py-2 bg-transparent outline-none text-sm"
                />
                <button className="bg-red-500 text-white px-4">
                  →
                </button>
              </div>
            </div>

          </div>

          {/* GRID SECTION */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* DESKTOP LOGO */}
            <div className="hidden lg:block">
              <img src={logo} className="w-12 mb-4" />
              <p className="text-gray-600">Fuel. Style. Connect.</p>
            </div>

            {/* QUICK LINKS */}
            <div>
              <h4 className="font-semibold text-red-500 mb-4">
                Quick links
              </h4>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>Home</li>
                <li>Food</li>
                <li>Fashion</li>
                <li>Events</li>
                <li>Visit Us</li>
                <li>About Us</li>
              </ul>
            </div>

            {/* SUPPORT */}
            <div>
              <h4 className="font-semibold text-red-500 mb-4">
                Support
              </h4>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>Help center</li>
                <li>FAQs</li>
                <li>Privacy Policy</li>
                <li>Terms & Conditions</li>
                <li>Subscription Policy</li>
              </ul>
            </div>

            {/* CONNECT */}
            <div>
              <h4 className="font-semibold text-red-500 mb-4">
                Connect with Us
              </h4>
              <ul className="space-y-2 text-gray-600 text-sm">
                <li>Instagram</li>
                <li>YouTube</li>
                <li>LinkedIn</li>
                <li>X (Twitter)</li>
              </ul>
            </div>

          </div>

          {/* DESKTOP NEWSLETTER */}
          <div className="hidden lg:flex max-w-7xl mx-auto mt-14 items-center justify-between border-t pt-10">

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
      </div>
    </footer>
  );
}