export default function AboutSection() {
  return (
    <section className="py-28 bg-gray-100 px-10">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-6 mb-16">

          <div className="w-[2px] h-16 bg-red-500 relative">
            <span className="absolute -bottom-3 -left-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </div>

          <h2 className="text-4xl font-bold">
            About <span className="text-red-500">Calor'ye Hive</span>
          </h2>

          <div className="w-px h-10 bg-gray-300"></div>

          <p className="text-gray-600 uppercase tracking-wider">
            YOUR LIFESTYLE. SIMPLIFIED.
          </p>

        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left Text */}
          <div className="space-y-6 text-gray-600 text-lg leading-relaxed">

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

            <button className="mt-4 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-medium transition">
              Learn More
            </button>

          </div>

          {/* Right Feature Cards */}
          <div className="grid grid-cols-2 gap-6">

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="font-semibold text-lg mb-2">Smart Food</h4>
              <p className="text-sm text-gray-500">
                Calorie-based meal bowls and restaurant ordering.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="font-semibold text-lg mb-2">Fashion</h4>
              <p className="text-sm text-gray-500">
                Streetwear and sport-inspired apparel.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="font-semibold text-lg mb-2">Services</h4>
              <p className="text-sm text-gray-500">
                Book gig-worker services and appointments.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h4 className="font-semibold text-lg mb-2">Experiences</h4>
              <p className="text-sm text-gray-500">
                Discover lifestyle events and activities.
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}