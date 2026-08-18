export default function WhatsNewSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-8 md:px-10 bg-[#efe5d7]">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-10 sm:mb-16">

          <div className="flex items-center gap-4">
            <div className="w-12 sm:w-16 h-[2px] bg-orange-400 relative">
              <span className="absolute -left-3 -top-1.5 w-3 h-3 bg-orange-400 rounded-full"></span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black">
              Whats New Across
              <span className="text-[#FEB14c]"> Calor'ye Hive</span>
            </h2>
          </div>

          <div className="hidden md:block w-px h-10 bg-gray-400"></div>

          <p className="text-gray-700 text-sm sm:text-base max-w-xl leading-relaxed">
            CALOR'YE HIVE is a unified lifestyle platform combining
            <span className="font-semibold">
              {" "}NUTRITION, STYLE, and EXPERIENCES.
            </span>
          </p>

        </div>

        {/* What's New Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">
              Calorie-Based Smart Meals
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Customize your food bowls based on calorie needs through our
              digital kitchen ecosystem. Flexible subscription plans help users
              maintain consistent nutrition and healthy lifestyles.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">
              Streetwear & Sport Fashion
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Discover unique streetwear and sport-inspired apparel designed to
              combine performance, comfort, and everyday style.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">
              Gig Services & Appointments
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Easily schedule local or online gig-worker services and
              appointments through a single lifestyle platform.
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">
              Events & Lifestyle Experiences
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Book tickets for parties, social events, sports activities, and
              adventure experiences designed to promote work-life balance.
            </p>
          </div>

          {/* Card 5 */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">
              Seamless Smart Delivery
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Experience faster deliveries with our NFC-based confirmation
              system that simplifies delivery verification and enhances user
              convenience.
            </p>
          </div>

          {/* Card 6 */}
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-3">
              Wellness & Reward Ecosystem
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Users completing 100 subscription meals receive complimentary
              doctor consultations, encouraging healthier lifestyle habits.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}