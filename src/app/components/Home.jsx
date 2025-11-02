import Image from "next/image";
import React from "react";
import recipe from "../../images/recipe.jpeg";

const preparation = [
  { label: "Total", value: "Approximately 10mins" },
  { label: "Preparation", value: "5mins" },
  { label: "Cooking", value: "5mins" },
];

const ingredients = [
  "2-3 large eggs",
  "Salt, to taste",
  "Pepper, to taste",
  "One tablespoon of butter or oil",
  "Optional fillings: cheese, diced vegetables, cooked meats, herbs.",
];

const instructions = [
  "Beat the eggs: In a bowl, beat the eggs with a pinch of salt and pepper until well mixed. Add a tablespoon of water or milk for a fluffier texture.",
  "Heat the pan: Place a non-stick frying pan over medium heat and add butter or oil.",
  "Cook the omelette: Once the butter is melted and bubbling, pour in the eggs and tilt the pan so they coat evenly.",
  "Add fillings (optional): When the edges set but the middle is slightly runny, sprinkle your chosen fillings over one half.",
  "Fold and serve: Carefully lift one edge and fold over the fillings. Cook another minute, then slide onto a plate.",
  "Enjoy: Serve hot, with additional salt and pepper if needed.",
];

const nutrition = [
  { name: "Calories", value: "277kcal" },
  { name: "Carbs", value: "0g" },
  { name: "Protein", value: "20g" },
  { name: "Fat", value: "22g" },
];

const Homepage = () => {
  return (
    <div className="bg-[#f3e5d8] flex justify-center items-center min-h-screen py-10 px-6 sm:px-10 md:px-16">
      <div className="p-6 relative bg-white rounded-lg max-w-xl w-full shadow-md">
        <Image
          src={recipe}
          alt="recipe"
          className="rounded-lg w-full object-cover"
        />

        <h2 className="my-4 text-black font-outfit text-3xl sm:text-4xl">
          Simple Omelette Recipe
        </h2>

        <p className="my-2 text-black/60 font-medium text-sm">
          An easy and quick dish, perfect for any meal. This classic omelette
          combines beaten eggs cooked to perfection, optionally filled with your
          choice of cheese, vegetables, or meats.
        </p>

        {/* Preparation */}
        <div className="bg-[#fff7fc] mx-2 sm:mx-4 my-6 rounded-lg p-4">
          <h2 className="text-[#72314f] mx-5 text-md font-semibold">
            Preparation time
          </h2>
          <ul className="mx-8 flex flex-col gap-2 my-3">
            {preparation.map((item, index) => (
              <li
                key={index}
                className="text-gray-400 list-disc list-inside marker:text-[#72314f] font-light text-sm"
              >
                <span className="text-black/80">{item.label}:</span>{" "}
                {item.value}
              </li>
            ))}
          </ul>
        </div>

        {/* Ingredients */}
        <div className="pb-4 border-gray-300 border-b">
          <h2 className="text-[#72314f] mx-5 text-2xl">Ingredients</h2>
          <ul className="mx-8 flex flex-col gap-2 my-3">
            {ingredients.map((ingredient, index) => (
              <li
                key={index}
                className="text-black/70 list-disc list-inside marker:text-[#72314f] font-light text-sm"
              >
                {ingredient}
              </li>
            ))}
          </ul>
        </div>

        {/* Instructions */}
        <div className="pb-4 border-gray-300 border-b my-6">
          <h2 className="text-[#72314f] mx-5 text-2xl">Instructions</h2>
          <ul className="mx-8 flex flex-col gap-2 my-3">
            {instructions.map((step, index) => (
              <li
                key={index}
                className="text-black/70 list-decimal list-inside marker:text-[#72314f] font-light text-sm leading-relaxed"
              >
                {step}
              </li>
            ))}
          </ul>
        </div>

        {/* Nutrition */}
        <div className="pb-4">
          <h2 className="text-[#72314f] mx-5 text-2xl">Nutrition</h2>
          <p className="text-gray-600 mx-5 mb-4 text-sm">
            The table below shows nutritional values per serving without the
            additional fillings.
          </p>

          <table className="w-full text-left border- border-spacing-y-2">
            <tbody>
              {nutrition.map((item, index) => (
                <tr key={index} className="border-b border-gray-200">
                  <td className="py-2 px-10 text-gray-600">{item.name}</td>
                  <td className="py-2 px-10 font-bold text-rose-800">
                    {item.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
