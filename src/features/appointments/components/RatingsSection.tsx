import { useEffect, useState } from "react";
import {
  ThumbsUp,
  ThumbsDown,
  Star,
  Clock3,
} from "lucide-react";

interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  likes: number;
  dislikes: number;
  date: string;
  time: string;
}

interface RatingSummary {
  average: number;
  totalReviews: number;
  breakdown: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
}

export default function RatingsSection() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [summary, setSummary] =
    useState<RatingSummary | null>(null);

  useEffect(() => {
    const fetchRatings = async () => {
      await new Promise((res) =>
        setTimeout(res, 500)
      );

      const mockReviews: Review[] = [
        {
          id: 1,
          name: "James Gosh",
          rating: 5,
          comment:
            "Absolutely amazing experience. The support team was extremely professional and responsive throughout the process.",
          likes: 128,
          dislikes: 3,
          date: "12 May 2026",
          time: "10:45 AM",
        },

        {
          id: 2,
          name: "Priya Sharma",
          rating: 5,
          comment:
            "One of the best services I have used recently. Communication was excellent and the final result looked premium.",
          likes: 214,
          dislikes: 2,
          date: "10 May 2026",
          time: "07:20 PM",
        },

        {
          id: 3,
          name: "Rahul Verma",
          rating: 4,
          comment:
            "Great experience overall. The team was friendly and helpful from start to finish.",
          likes: 84,
          dislikes: 6,
          date: "08 May 2026",
          time: "01:15 PM",
        },

        {
          id: 4,
          name: "Sophia Williams",
          rating: 5,
          comment:
            "Very professional and trustworthy service. The quality and support were excellent.",
          likes: 167,
          dislikes: 4,
          date: "06 May 2026",
          time: "09:10 AM",
        },

        {
          id: 5,
          name: "Arjun Reddy",
          rating: 4,
          comment:
            "Good overall experience. Customer support was responsive and the delivery quality was impressive.",
          likes: 73,
          dislikes: 5,
          date: "03 May 2026",
          time: "05:40 PM",
        },

        {
          id: 6,
          name: "Emily Johnson",
          rating: 5,
          comment:
            "Fantastic experience from beginning to end. Everything felt smooth and modern.",
          likes: 245,
          dislikes: 3,
          date: "01 May 2026",
          time: "11:05 AM",
        },
      ];

      const mockSummary: RatingSummary = {
        average: 4.8,
        totalReviews: 12487,
        breakdown: {
          5: 9680,
          4: 2015,
          3: 470,
          2: 190,
          1: 132,
        },
      };

      setReviews(mockReviews);
      setSummary(mockSummary);
    };

    fetchRatings();
  }, []);

  if (!summary) {
    return (
      <div className="p-10 text-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-white px-0 sm:px-6 py-1 sm:py-16">
      <div className="w-full sm:w-[90%] lg:w-[90%] mx-auto">
         <h2 className="text-[30px] sm:text-2xl font-semibold text-gray-800">
            Rating & Reviews
          </h2>

        {/* TOP SECTION */}
        <div
          className="
            flex flex-col lg:flex-row
            lg:justify-between lg:items-start
            gap-6 mb-10
          "
        >
           <div
              className="
                text-[48px] sm:text-[64px] lg:text-[88px]
                font-semibold text-black leading-none
              "
            >
              {summary.average}

              <span className="text-[20px] sm:text-[28px] lg:text-[33px] font-medium">
                /5
              </span>

              <div className="flex gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-orange-400 text-orange-400"
                  />
                ))}
              </div>

              <p className="text-sm text-gray-500 mt-2">
                Based on{" "}
                {summary.totalReviews.toLocaleString()}{" "}
                verified reviews
              </p>
            </div>
         

          <div
            className="
              flex flex-col sm:flex-row
              items-start sm:items-center
              gap-6 sm:gap-12
            "
          >

            {/* AVG RATING */}
           

            {/* BREAKDOWN */}
            <div className="space-y-3 w-full sm:w-auto">
              {[5, 4, 3, 2, 1].map((star) => {
                const count =
                  summary.breakdown[
                    star as keyof typeof summary.breakdown
                  ];

                const percentage =
                  (count /
                    summary.totalReviews) *
                  100;

                return (
                  <div
                    key={star}
                    className="flex items-center gap-3"
                  >
                    <span className="text-sm text-gray-600 w-3 font-medium">
                      {star}
                    </span>

                    <div
                      className="
                        w-full sm:w-48
                        h-3 bg-gray-200 rounded-full overflow-hidden
                      "
                    >
                      <div
                        className="h-full bg-orange-400 rounded-full transition-all duration-700"
                        style={{
                          width: `${percentage}%`,
                        }}
                      />
                    </div>

                    <span className="text-xs text-gray-500 w-14">
                      {count > 999
                        ? `${(
                            count / 1000
                          ).toFixed(1)}k`
                        : count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* REVIEWS */}
        <div className="space-y-5">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="
                bg-[#F8F8F8]
                w-full
                rounded-[40px]
                p-4 sm:p-6
                shadow-sm
                hover:shadow-md
                transition-all
              "
            >

              {/* HEADER */}
              <div className="flex items-start justify-between gap-3 flex-wrap">

                <div>
                  <h4 className="font-semibold text-gray-800 text-sm sm:text-lg">
                    {review.name}
                  </h4>

                  <div className="flex gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? "fill-orange-400 text-orange-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <Clock3 className="w-3 h-3" />

                  <span>
                    {review.date} • {review.time}
                  </span>
                </div>
              </div>

              {/* COMMENT */}
              <p className="text-sm sm:text-[15px] text-gray-70 mt-4 leading-[28px]">
                {review.comment}
              </p>

              {/* ACTIONS */}
              <div className="flex gap-6 mt-5 text-gray-400 items-center">

                <button className="flex items-center gap-2 hover:text-green-600 transition-colors">
                  <ThumbsUp className="w-4 h-4" />

                  <span className="text-sm">
                    {review.likes}
                  </span>
                </button>

                <button className="flex items-center gap-2 hover:text-red-500 transition-colors">
                  <ThumbsDown className="w-4 h-4" />

                  <span className="text-sm">
                    {review.dislikes}
                  </span>
                </button>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}