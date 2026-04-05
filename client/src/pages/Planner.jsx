import { useState } from "react";

function Planner() {
  const [days, setDays] = useState(1);
  const [interest, setInterest] = useState("");
  const [plan, setPlan] = useState([]);

  const generatePlan = () => {
    let itinerary = [];

    if (interest === "adventure") {
      itinerary = [
        "River Rafting",
        "Camping by Ganga",
        "Bungee Jumping",
        "Cliff Jumping",
      ];
    } else if (interest === "spiritual") {
      itinerary = [
        "Ganga Aarti",
        "Temple Visit",
        "Yoga Session",
        "Meditation",
      ];
    } else {
      itinerary = [
        "Explore Cafes",
        "Lakshman Jhula Walk",
        "Sunset at Ganga",
      ];
    }

    setPlan(itinerary.slice(0, days));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      
      <div className="bg-white p-8 rounded-xl shadow-lg w-[350px]">
        
        <h1 className="text-2xl font-bold text-center mb-6">
          AI Travel Planner
        </h1>

        {/* Days Input */}
        <input
          type="number"
          placeholder="Enter number of days"
          value={days}
          onChange={(e) => setDays(e.target.value)}
          className="w-full border p-2 mb-4 rounded"
        />

        {/* Interest Dropdown */}
        <select
          onChange={(e) => setInterest(e.target.value)}
          className="w-full border p-2 mb-4 rounded"
        >
          <option value="">Select Interest</option>
          <option value="adventure">Adventure</option>
          <option value="spiritual">Spiritual</option>
          <option value="mixed">Mixed</option>
        </select>

        {/* Button */}
        <button
          onClick={generatePlan}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Generate Plan
        </button>

        {/* Result */}
        {plan.length > 0 && (
          <div className="mt-6">
            <h2 className="font-semibold mb-2">Your Plan:</h2>
            <ul className="space-y-1">
              {plan.map((item, index) => (
                <li key={index} className="bg-gray-100 p-2 rounded">
                  Day {index + 1}: {item}
                </li>
              ))}
            </ul>
          </div>
        )}

      </div>
    </div>
  );
}

export default Planner;