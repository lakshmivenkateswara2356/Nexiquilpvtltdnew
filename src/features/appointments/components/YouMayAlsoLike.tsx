import { Heart } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Beautician",
    name: "K. Snehitha",
    category: "HAIRCUTS & SHAVES",
    location: "Banjara Hills, Hyderabad",
    price: "₹500",
    rating: 4.7,
    tag: "Home-visit",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
    avatar:
      "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 2,
    title: "Beautician",
    name: "K. Snehitha",
    category: "HAIRCUTS & SHAVES",
    location: "Banjara Hills, Hyderabad",
    price: "₹500",
    rating: 4.7,
    tag: "Home-visit",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9",
    avatar:
      "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 3,
    title: "Attorney & Law Services",
    name: "Adv. Priya Sharma",
    category: "LEGAL SERVICES",
    location: "Banjara Hills, Hyderabad",
    price: "₹500",
    rating: 4.7,
    tag: "Virtual",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f",
    avatar:
      "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

function ServiceCard({ item }) {
  return (
    <div className="group relative rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.35)]">
      
      {/* Image */}
      <img
        src={item.image}
        alt={item.title}
        className="h-[300px] w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

      {/* Top Section */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
        <span className="text-[10px] tracking-widest text-white/80 border border-white/30 px-3 py-1 rounded-full backdrop-blur">
          {item.category}
        </span>

        <button className="bg-white/90 hover:bg-white transition p-2 rounded-full">
          <Heart className="w-4 h-4 text-black" />
        </button>
      </div>

      {/* Bottom Content */}
      <div className="absolute backdrop-blur-[10px]
          bg-white/10 bottom-0 w-full p-5 text-white">
        
        {/* Avatar + Rating */}
        <div className="flex  items-center gap-2 mb-2">
          <img
            src={item.avatar}
            className="w-11 h-11 rounded-full border-2 mt-[-70px] border-white"
          />

          <div className="text-xs leading-tight">
            <p className="font-medium">{item.title}</p>
            <p className="text-white/70 text-[11px]">{item.name}</p>
          </div>

          <span className="ml-auto text-[11px] bg-white text-black px-2 py-0.5 rounded-md font-medium">
            ⭐ {item.rating}
          </span>
        </div>

        {/* Location */}
        <p className="text-[11px] text-white/70 mb-3">
          📍 {item.location}
        </p>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] text-white/60">Price starts from</p>
            <p className="text-2xl font-bold">{item.price}</p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-white/20 backdrop-blur px-3 py-1 rounded-full">
              {item.tag}
            </span>

            <button className="w-9 h-9 flex items-center justify-center rounded-full border border-white hover:bg-white hover:text-black transition">
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function YouMayAlsoLike({ data = services }) {
  return (
    <section className="px-6 py-20 bg-white">
      
      {/* Header */}
      <div className="text-center max-w-xl mx-auto mb-14">
        <h2 className="text-3xl font-semibold text-gray-900">
          You Might Also Like
        </h2>
        <p className="text-gray-500 text-sm mt-3 leading-relaxed">
          Discover our top picks that are freshly made, bursting with flavor,
          and tailored to help you achieve your goals.
        </p>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {data.map((item) => (
          <ServiceCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}