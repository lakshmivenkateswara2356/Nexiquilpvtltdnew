import { useEffect, useState } from "react";
import { ThumbsUp, ThumbsDown, Star } from "lucide-react";

interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  likes: number;
  dislikes: number;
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
  const [summary, setSummary] = useState<RatingSummary | null>(null);

  useEffect(() => {
    const fetchRatings = async () => {
      await new Promise((res) => setTimeout(res, 500));

      const mockReviews: Review[] = [
        {
          id: 1,
          name: "James Gosh",
          rating: 4,
          comment: "Very professional service. Highly recommended!",
          likes: 12,
          dislikes: 1,
        },
        {
          id: 2,
          name: "Priya Sharma",
          rating: 5,
          comment: "Amazing experience. Smooth process and great support.",
          likes: 20,
          dislikes: 0,
        },
        {
          id: 3,
          name: "Rahul Verma",
          rating: 3,
          comment: "Service was okay but could be improved.",
          likes: 5,
          dislikes: 3,
        },
      ];

      const mockSummary: RatingSummary = {
        average: 4.5,
        totalReviews: 347,
        breakdown: {
          5: 180,
          4: 90,
          3: 40,
          2: 20,
          1: 17,
        },
      };

      setReviews(mockReviews);
      setSummary(mockSummary);
    };

    fetchRatings();
  }, []);

  if (!summary) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  return (
    <div className="bg-white px-0 sm:px-6 py-1 sm:py-16">
      <div className="w-full sm:w-[90%] lg:w-[90%] mx-auto">

        {/* TOP SECTION */}
        <div className="
          flex flex-col lg:flex-row 
          lg:justify-between lg:items-start 
          gap-6 mb-10
        ">
          <h2 className="text-[30px] sm:text-2xl font-semibold text-gray-800">
            Rating & Reviews
          </h2>

          <div className="
            flex flex-col sm:flex-row 
            items-start sm:items-center 
            gap-6 sm:gap-12
          ">

            {/* AVG RATING */}
            <div className="
              text-[48px] sm:text-[64px] lg:text-[88px] 
              font-semibold text-black leading-none
            ">
              {summary.average}
              <span className="text-[20px] sm:text-[28px] lg:text-[33px] font-medium">
                /5
              </span>
            </div>

            {/* BREAKDOWN */}
            <div className="space-y-2 w-full sm:w-auto">
              {[5, 4, 3, 2, 1].map((star) => {
                const count =
                  summary.breakdown[
                    star as keyof typeof summary.breakdown
                  ];
                const percentage =
                  (count / summary.totalReviews) * 100;

                return (
                  <div key={star} className="flex items-center gap-2">
                    <span className="text-sm text-gray-500 w-3">
                      {star}
                    </span>

                    <div className="
                      w-full sm:w-40 
                      h-2 bg-gray-200 rounded-full overflow-hidden
                    ">
                      <div
                        className="h-full bg-orange-400"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* REVIEWS LIST */}
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-[#F8F8F8] w-[100%] rounded-[40px] p-4 sm:p-5 shadow-sm"
            >
              <h4 className="font-semibold text-gray-800 text-sm sm:text-base">
                {review.name}
              </h4>

              {/* STARS */}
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

              {/* COMMENT */}
              <p className="text-xs sm:text-sm text-gray-500 mt-2 leading-relaxed">
                {review.comment}
              </p>

              {/* ACTIONS */}
              <div className="flex gap-4 mt-3 text-gray-400 items-center">

                <button className="flex items-center gap-1 hover:text-green-600">
                  <ThumbsUp className="w-4 h-4" />
                  <span className="text-xs">{review.likes}</span>
                </button>

                <button className="flex items-center gap-1 hover:text-red-500">
                  <ThumbsDown className="w-4 h-4" />
                  <span className="text-xs">{review.dislikes}</span>
                </button>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}