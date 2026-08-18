export default function AboutSection() {
  return (
    <section className="py-16 sm:py-24 md:py-28 bg-gray-100 px-4 sm:px-8 md:px-10">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-10 sm:mb-16">

          <div className="flex items-center gap-4">
            <div className="w-[2px] h-12 sm:h-16 bg-red-500 relative">
              <span className="absolute -bottom-3 -left-1 w-3 h-3 bg-red-500 rounded-full"></span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
              About <span className="text-red-500">Calor'ye Hive</span>
            </h2>
          </div>

          <div className="hidden md:block w-px h-10 bg-gray-300"></div>

          <p className="text-gray-600 text-xs sm:text-sm uppercase tracking-wider font-semibold">
            YOUR LIFESTYLE. SIMPLIFIED.
          </p>

        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-start">

          {/* Left Text */}
          <div className="space-y-4 sm:space-y-6 text-gray-600 text-base sm:text-lg leading-relaxed">

            <p>
              CALOR'YE HIVE is building India’s first unified lifestyle ecosystem —
              a platform designed to simplify the way people live, eat, shop,
              connect, and experience everyday life.
            </p>

            <p>
              In today’s fast-moving world, everyday needs such as ordering food,
              managing services, maintaining health, shopping fashion, or
              planning events are scattered across multiple apps.
            </p>

            <p>
              CALOR'YE HIVE brings everything together into one seamless
              ecosystem connecting food, fashion, health, services, and
              experiences into a single lifestyle hub.
            </p>

            <button className="mt-4 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg text-sm sm:text-base font-medium transition shadow-md">
              Learn More
            </button>

          </div>

          {/* Right Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

            <div className="bg-white p-5 sm:p-6 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="font-semibold text-base sm:text-lg mb-2">Smart Food</h4>
              <p className="text-xs sm:text-sm text-gray-500">
                Calorie-based meal bowls and restaurant ordering.
              </p>
            </div>

            <div className="bg-white p-5 sm:p-6 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="font-semibold text-base sm:text-lg mb-2">Fashion</h4>
              <p className="text-xs sm:text-sm text-gray-500">
                Streetwear and sport-inspired apparel.
              </p>
            </div>

            <div className="bg-white p-5 sm:p-6 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="font-semibold text-base sm:text-lg mb-2">Services</h4>
              <p className="text-xs sm:text-sm text-gray-500">
                Book gig-worker services and appointments.
              </p>
            </div>

            <div className="bg-white p-5 sm:p-6 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="font-semibold text-base sm:text-lg mb-2">Experiences</h4>
              <p className="text-xs sm:text-sm text-gray-500">
                Discover lifestyle events and activities.
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}