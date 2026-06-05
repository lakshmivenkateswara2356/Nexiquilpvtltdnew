import React, { useState } from "react";
import { ArrowLeft, Target } from "lucide-react";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

const DIET_OPTIONS = [
  "Balanced",
  "Low Carbs",
  "Vegetarian",
  "High Protein",
  "Vegan",
  "Pescatarian",
  "Keto",
  "Paleo",
];

const ALLERGIES = [
  "Dairy",
  "Eggs",
  "Peanuts",
  "Tree Nuts",
  "Soya",
];

const DISLIKES = [
  "Mushrooms",
  "Onions",
  "Olives",
  "Eggplants",
  "Sea foods",
];

export default function SubscriptionPersonalization() {
  const navigate = useNavigate();
const { id } = useParams();

  const [selectedMember, setSelectedMember] = useState("You (Primary)");

  const [calories, setCalories] = useState(2000);

  const [selectedDiet, setSelectedDiet] =
    useState("Balanced");

  const [allergies, setAllergies] =
    useState<string[]>([]);

  const [customAllergy, setCustomAllergy] =
    useState("");

  const [members, setMembers] =
    useState<string[]>(["You (Primary)"]);

  const [newMember, setNewMember] =
    useState("");

  const [ingredientDislikes, setIngredientDislikes] =
    useState<string[]>([]);

  const [customDislike, setCustomDislike] =
    useState("");

  const toggleAllergy = (item: string) => {
    setAllergies((prev) =>
      prev.includes(item)
        ? prev.filter((a) => a !== item)
        : [...prev, item]
    );
  };

  const toggleDislike = (item: string) => {
    setIngredientDislikes((prev) =>
      prev.includes(item)
        ? prev.filter((a) => a !== item)
        : [...prev, item]
    );
  };

  const addAllergy = () => {
    if (!customAllergy.trim()) return;

    setAllergies((prev) => [
      ...prev,
      customAllergy,
    ]);

    setCustomAllergy("");
  };

  const addMember = () => {
    if (!newMember.trim()) return;

    setMembers((prev) => [
      ...prev,
      newMember,
    ]);

    setNewMember("");
  };

  const addDislike = () => {
    if (!customDislike.trim()) return;

    setIngredientDislikes((prev) => [
      ...prev,
      customDislike,
    ]);

    setCustomDislike("");
  };

  return (
    <div className="min-h-screen lg:px-[70px] sm:px-[10px] bg-[white] py-10">

      <div className="w-full mx-auto px-6">

        {/* Breadcrumb */}

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-3 text-[18px] text-[#444] mb-4"
        >
          <ArrowLeft />
          Home / Plans
        </button>

        {/* MEMBER SELECT */}

        <div className="mb-5">

          <div className="flex items-center gap-3 mb-5">

            <Target
              size={20}
              className="text-red-500"
            />

            <h2 className="font-bold text-[20px]">
              Select The Individual
            </h2>

          </div>

          <div className="flex gap-4 flex-wrap">

            {members.map((member) => (
              <button
                key={member}
                onClick={() =>
                  setSelectedMember(member)
                }
                className={`px-6 py-2 text-[14px] rounded-[15px] border transition ${
                  selectedMember === member
                    ? "bg-red-600 text-white border-red-600"
                    : "bg-white border-gray-300"
                }`}
              >
                {member}
              </button>
            ))}

          </div>
        </div>

        {/* CALORIES */}

        <div className="bg-white rounded-[30px] p-6 border mb-3">

          <div className="flex items-center gap-3 mb-3">

            <Target
              size={20}
              className="text-red-500"
            />

            <h3 className="text-[20px] font-bold">
              Order Placed
            </h3>

          </div>

          <p className="mb-4 text-gray-600">
            Target calories per day
          </p>
           <div className="mt-3 flex justify-end">

            <div className="bg-green-100 text-green-700 px-6 py-3 text-[12px] rounded-full font-semibold">
              {calories} cal
            </div>

          </div>

          <input
            type="range"
            min={1000}
            max={5000}
            value={calories}
            onChange={(e) =>
              setCalories(
                Number(e.target.value)
              )
            }
            className="w-full accent-red-600"
          />

          <div className="flex justify-between mt-4 text-gray-600">
            <span>1000</span>
            <span>2500</span>
            <span>5000</span>
          </div>

         

        </div>

        {/* DIET */}

        <div className="bg-white rounded-[30px] p-6 border mb-5">

          <h3 className="font-bold text-[20px] mb-2">
            Diet Preferences
          </h3>

          <p className="text-gray-500 text-[14px] mb-4">
            Select all that apply to you
          </p>

          <div className="grid md:grid-cols-2 gap-4">

            {DIET_OPTIONS.map((diet) => (

              <div
                key={diet}
                onClick={() =>
                  setSelectedDiet(diet)
                }
                className={`border rounded-[24px]  p-4 cursor-pointer transition ${
                  selectedDiet === diet
                    ? "border-red-600 bg-red-50"
                    : "border-gray-200"
                }`}
              >
                <h4 className="font-bold text-[16px]">
                  {diet}
                </h4>

                <p className="text-gray-500 mt-2 text-[14px]">
                  A healthy mix of all food groups
                </p>

              </div>

            ))}

          </div>

        </div>

        {/* ALLERGIES */}

        <div className="bg-white rounded-[30px] p-6 border mb-5">

          <h3 className="font-bold text-[20px] mb-2">
            Allergies & Restrictions
          </h3>

          <p className="text-gray-500 text-[14px] mb-4">
            Select ingredients you're allergic to
          </p>

          <div className="flex flex-wrap gap-4 mb-8">

            {ALLERGIES.map((item) => (

              <button
                key={item}
                onClick={() =>
                  toggleAllergy(item)
                }
                className={`px-6 py-2 text-[14px] rounded-full border ${
                  allergies.includes(item)
                    ? "bg-red-600 text-white"
                    : "bg-gray-50"
                }`}
              >
                {item}
              </button>

            ))}

          </div>

          <div className="flex gap-4">

            <input
              value={customAllergy}
              onChange={(e) =>
                setCustomAllergy(
                  e.target.value
                )
              }
              placeholder="Add custom allergy"
              className="flex-1 border rounded-full px-6 py-3"
            />

            <button
              onClick={addAllergy}
              className="bg-red-600 text-white text-[14px] px-10 rounded-full"
            >
              Add
            </button>

          </div>

        </div>

        {/* MEMBERS */}

        <div className="bg-white rounded-[30px] p-6 border mb-5">

          <h3 className="font-bold text-[20px] mb-2">
            Members (Optional)
          </h3>

          <p className="text-gray-500 text-[14px] mb-4">
            Add family members
          </p>

          <div className="flex flex-wrap gap-3 mb-4">

            {members.map((member) => (
              <div
                key={member}
                className="px-5 py-3 text-[14px] rounded-full bg-gray-100"
              >
                {member}
              </div>
            ))}

          </div>

          <div className="flex gap-4">

            <input
              value={newMember}
              onChange={(e) =>
                setNewMember(
                  e.target.value
                )
              }
              placeholder="Add your members"
              className="flex-1 border rounded-full px-6 py-3 text-[14px]"
            />

            <button
              onClick={addMember}
              className="bg-red-600 text-white text-[14px] px-10 rounded-full"
            >
              Add
            </button>

          </div>

        </div>

        {/* DISLIKES */}

        <div className="bg-white rounded-[30px] p-6 border mb-5">

          <h3 className="font-bold text-[20px] mb-2">
            Ingredient Dislikes
          </h3>

          <p className="text-gray-500 text-[14px] mb-4">
            Select ingredients you prefer to avoid
          </p>

          <div className="flex flex-wrap gap-4 mb-4">

            {DISLIKES.map((item) => (

              <button
                key={item}
                onClick={() =>
                  toggleDislike(item)
                }
                className={`px-6 py-3 text-[14px] rounded-full border ${
                  ingredientDislikes.includes(item)
                    ? "bg-red-600 text-white"
                    : "bg-gray-50"
                }`}
              >
                {item}
              </button>

            ))}

          </div>

          <div className="flex gap-4">

            <input
              value={customDislike}
              onChange={(e) =>
                setCustomDislike(
                  e.target.value
                )
              }
              placeholder="Add custom ingredients"
              className="flex-1 border rounded-full px-6 py-3 text-[14px]"
            />

            <button
              onClick={addDislike}
              className="bg-red-600 text-white text-[14px] px-10 rounded-full"
            >
              Add
            </button>

          </div>

        </div>

        {/* CTA */}

        <div className="flex justify-center">

          <button 
          onClick={() =>
  navigate(
    `/subscription-plan/${id}/meal-selection`
  )
}
            className="bg-[#F4A949] hover:bg-[#e69b36] text-white font-semibold px-20 py-3 text-[14px] rounded-full"
          >
            Continue To Meal Selection
          </button>

        </div>

      </div>

    </div>
  );
}