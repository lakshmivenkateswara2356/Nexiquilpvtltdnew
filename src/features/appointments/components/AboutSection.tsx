"use client";

import { useState, useMemo } from "react";
import { useLocation } from "react-router-dom";
import ServiceUI from "./servicesui";

export default function AboutSection({
  selectedService,
  setSelectedService,
}: any) {
  const [activeTab, setActiveTab] = useState("about");
  const [showPortfolio, setShowPortfolio] = useState(false);

  const location = useLocation();

  /* GET CARD FROM NAVIGATION */
  const card = location.state?.card || {};

  /* ================= BUSINESS TYPE ================= */

  const businessType =
    card.serviceType ||
    card.category ||
    "Business";

  /* ================= DYNAMIC ABOUT CONTENT ================= */

  const businessContent: any = {
    Lawyer: {
      tagline:
        "Professional legal solutions for individuals and businesses.",

      description:
        "Our law firm provides trusted legal guidance across corporate law, civil disputes, documentation, compliance, and legal consultation services. We focus on protecting client interests with professionalism, transparency, and strategic legal expertise.",

      mission:
        "To provide reliable and result-oriented legal services with integrity and client-focused support.",

      vision:
        "To become a trusted legal partner delivering modern and accessible legal solutions.",

      experience: "12+ Years Experience",
      clients: "800+ Clients Served",
      projects: "1500+ Cases Resolved",
    },

    Software: {
      tagline:
        "Building scalable digital solutions for modern businesses.",

      description:
        "We specialize in software development, UI/UX design, cloud solutions, AI integration, and scalable web applications. Our technology team helps startups and enterprises transform ideas into powerful digital experiences.",

      mission:
        "To empower businesses through innovative software and cutting-edge technology solutions.",

      vision:
        "To create future-ready digital products that improve business growth and user experiences.",

      experience: "8+ Years Experience",
      clients: "300+ Clients",
      projects: "700+ Projects Delivered",
    },

    Medical: {
      tagline:
        "Compassionate healthcare focused on wellness and recovery.",

      description:
        "Our healthcare services focus on patient care, preventive treatments, diagnostics, and personalized medical consultation. We are committed to improving health and well-being through professional and compassionate care.",

      mission:
        "To deliver trusted healthcare solutions that improve lives and support healthier communities.",

      vision:
        "To provide accessible and high-quality healthcare with compassion and innovation.",

      experience: "15+ Years Experience",
      clients: "10K+ Patients Treated",
      projects: "24/7 Emergency Care",
    },

    Beauty: {
      tagline:
        "Premium beauty and wellness experiences tailored for you.",

      description:
        "We offer expert beauty, salon, skincare, spa, and wellness services using modern techniques and premium products. Our goal is to help clients feel confident, refreshed, and beautiful.",

      mission:
        "To provide exceptional beauty and wellness services with care and creativity.",

      vision:
        "To become a leading beauty destination known for quality and customer satisfaction.",

      experience: "7+ Years Experience",
      clients: "5000+ Happy Clients",
      projects: "1200+ Beauty Sessions",
    },

    Fitness: {
      tagline:
        "Transform your body and mind with expert fitness guidance.",

      description:
        "Our fitness programs focus on strength training, weight management, endurance, and overall wellness. We provide professional coaching and personalized fitness plans to help members achieve their goals.",

      mission:
        "To inspire healthier lifestyles through fitness and discipline.",

      vision:
        "To build a strong fitness community focused on transformation and wellness.",

      experience: "10+ Years Experience",
      clients: "4000+ Members",
      projects: "900+ Transformations",
    },

    default: {
      tagline:
        "Delivering trusted and professional services for modern customers.",

      description:
        "We are committed to providing high-quality professional services tailored to customer needs. Our focus is on reliability, customer satisfaction, and delivering exceptional experiences.",

      mission:
        "To provide dependable services that create long-term value for our customers.",

      vision:
        "To become a trusted brand recognized for quality and innovation.",

      experience: "5+ Years Experience",
      clients: "1000+ Customers",
      projects: "500+ Projects Completed",
    },
  };

  /* ================= CURRENT BUSINESS ================= */

  const currentBusiness = useMemo(() => {
    return (
      businessContent[businessType] ||
      businessContent.default
    );
  }, [businessType]);

  /* ================= DATA ================= */

  const data = {
    business: {
      name:
        card.title ||
        card.name ||
        "Business Profile",

      tagline:
        currentBusiness.tagline,

      description:
        currentBusiness.description,

      mission:
        currentBusiness.mission,

      vision:
        currentBusiness.vision,

      experience:
        currentBusiness.experience,

      clients:
        currentBusiness.clients,

      projects:
        currentBusiness.projects,
    },

    services: [
      {
        title: businessType,
        short:
          "Professional service solutions",
        full:
          "High-quality services tailored for customer requirements.",
      },
    ],

    photos: [
      card.backgroundImage ||
        card.image,
      card.profileImage ||
        card.image,
      card.backgroundImage ||
        card.image,
    ],

    portfolio: [
      card.backgroundImage ||
        card.image,
      card.profileImage ||
        card.image,
      card.backgroundImage ||
        card.image,
      card.profileImage ||
        card.image,
      card.backgroundImage ||
        card.image,
      card.profileImage ||
        card.image,
    ],

    location: {
      address:
        card.location ||
        "Hyderabad",
      lat: 17.4126,
      lng: 78.4482,
    },

    contact: {
      phone: "+91 9876543210",
      email: "contact@business.com",
      whatsapp: "+919876543210",
    },
  };

  const tabs = [
    {
      key: "about",
      label: "ABOUT US",
    },
    {
      key: "services",
      label: "OUR SERVICES",
    },
    {
      key: "location",
      label: "PHOTOS & LOCATION",
    },
  ];

  return (
    <div>
      <div
        className="
          bg-white
          rounded-[40px]
          border border-gray-200
          shadow-sm
          overflow-hidden
        "
      >
        {/* TABS */}

        <div
          className="
            flex gap-4
            bg-[#2A88BF]
            font-bold
            p-4
            text-white
            text-xs sm:text-sm
            overflow-x-auto
          "
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key);
                setShowPortfolio(false);
              }}
              className={`whitespace-nowrap transition-all duration-300 ${
                activeTab === tab.key
                  ? "text-black"
                  : "text-white/90"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ================= ABOUT ================= */}

        {activeTab === "about" && (
          <div className="p-5 sm:p-6">

            <div className="space-y-6">

              {/* HEADER */}

              <div>
                <h3
                  className="
                    text-2xl sm:text-3xl
                    font-bold
                    text-gray-900
                  "
                >
                  {data.business.name}
                </h3>

                <p
                  className="
                    text-sm sm:text-base
                    text-[#2A88BF]
                    mt-2
                    font-medium
                  "
                >
                  {data.business.tagline}
                </p>
              </div>

              {/* ABOUT */}

              <div className="space-y-3">
                <h4
                  className="
                    text-lg
                    font-semibold
                    text-gray-800
                  "
                >
                  About Business
                </h4>

                <p
                  className="
                    text-sm sm:text-[15px]
                    text-gray-500
                    leading-[30px]
                  "
                >
                  {data.business.description}
                </p>
              </div>

              {/* MISSION */}

              <div className="space-y-3">
                <h4
                  className="
                    text-lg
                    font-semibold
                    text-gray-800
                  "
                >
                  Our Mission
                </h4>

                <p
                  className="
                    text-sm sm:text-[15px]
                    text-gray-500
                    leading-[30px]
                  "
                >
                  {data.business.mission}
                </p>
              </div>

              {/* VISION */}

              <div className="space-y-3">
                <h4
                  className="
                    text-lg
                    font-semibold
                    text-gray-800
                  "
                >
                  Our Vision
                </h4>

                <p
                  className="
                    text-sm sm:text-[15px]
                    text-gray-500
                    leading-[30px]
                  "
                >
                  {data.business.vision}
                </p>
              </div>

              {/* STATS */}

              <div
                className="
                  grid
                  grid-cols-1 sm:grid-cols-3
                  gap-4
                "
              >
                {[

                  data.business.experience,

                  data.business.clients,

                  data.business.projects,

                ].map((item, i) => (
                  <div
                    key={i}
                    className="
                      bg-[#F8F8F8]
                      rounded-3xl
                      p-5
                      border border-gray-100
                    "
                  >
                    <h5
                      className="
                        text-2xl
                        font-bold
                        text-black
                      "
                    >
                      {item.split(" ")[0]}
                    </h5>

                    <p
                      className="
                        text-sm
                        text-gray-500
                        mt-2
                      "
                    >
                      {item.replace(
                        item.split(" ")[0],
                        ""
                      )}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          </div>
        )}

        {/* ================= SERVICES ================= */}

        {activeTab === "services" && (
          <ServiceUI
            services={data.services}
            selectedService={
              selectedService
            }
            setSelectedService={
              setSelectedService
            }
          />
        )}

        {/* ================= LOCATION ================= */}

        {activeTab === "location" && (
          <div className="p-4 space-y-6">

            <div
              className="
                grid
                grid-cols-2 sm:grid-cols-3
                gap-3
              "
            >
              {data.photos.map(
                (img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt=""
                    className="
                      h-28 sm:h-36
                      w-full
                      rounded-2xl
                      object-cover
                    "
                  />
                )
              )}
            </div>

          </div>
        )}
      </div>
    </div>
  );
}