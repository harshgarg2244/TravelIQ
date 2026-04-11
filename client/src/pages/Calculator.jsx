import { useState, useContext } from "react";
import { TravelContext } from "../context/TravelContext";

function Calculator() {
  const { planData } = useContext(TravelContext);

  const [budget, setBudget] = useState(5000);

  // 💰 Total cost
  const total = planData?.activities
    ? planData.activities.reduce((sum, item) => sum + item.cost, 0)
    : 0;

  // 📊 Budget comparison
  const difference = budget - total;

  let status = "";
  if (difference > 0) {
    status = "Under Budget ✅";
  } else if (difference < 0) {
    status = "Over Budget ⚠️";
  } else {
    status = "Exact Budget 🎯";
  }

  // 📍 Distance & Time (approx)
  const activityCount = planData?.activities?.length || 0;
  const distance = activityCount * 6; // km
  const time = activityCount * 20; // mins

  // 💡 Cheaper options
  const cheaperOptions = {
    Bungee: { name: "Local Trek", cost: 300 },
    Rafting: { name: "River Walk", cost: 200 },
    Camping: { name: "Hostel Stay", cost: 500 },
    "Cafe Visit": { name: "Street Food", cost: 150 },
  };

  // 🔄 Suggested plan
  let suggestedPlan = [];

  if (difference < 0 && planData?.activities) {
    suggestedPlan = planData.activities.map(
      (item) => cheaperOptions[item.name] || item
    );
  }

  const suggestedTotal = suggestedPlan.reduce(
    (sum, item) => sum + item.cost,
    0
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 to-purple-700">

      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8 w-[360px] text-white text-center">

        <h1 className="text-3xl font-bold mb-4">
          Travel Cost Calculator
        </h1>

        {/* Planner Info */}
        {planData ? (
          <p className="text-sm mb-4 opacity-90">
            Based on your {planData.days}-day plan
          </p>
        ) : (
          <p className="text-sm mb-4 opacity-70">
            No plan found
          </p>
        )}

        {/* Budget Input */}
        <input
          type="number"
          placeholder="Enter your total budget (₹)"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="w-full p-2 mb-4 rounded bg-white/20 border border-white/30"
        />

        {/* Cost Breakdown */}
        {planData?.activities && (
          <div className="mb-4 text-left">
            <h3 className="font-semibold mb-2">Cost Breakdown:</h3>

            {planData.activities.map((item, index) => (
              <p key={index}>
                {item.name}: ₹{item.cost}
              </p>
            ))}
          </div>
        )}

        {/* Total */}
        <div className="bg-white/20 p-4 rounded-xl">
          <h2 className="text-lg mb-2">Total Cost</h2>
          <p className="text-4xl font-bold">₹{total}</p>
        </div>

        {/* Budget Result */}
        <div className="mt-4">
          <p className="text-lg font-semibold">{status}</p>

          <p>
            {difference >= 0
              ? `You save ₹${difference}`
              : `You exceed by ₹${Math.abs(difference)}`}
          </p>
        </div>

        {/* Distance + Time */}
        {activityCount > 1 && (
          <div className="mt-4 text-sm">
            <p>📍 Distance: {distance} km</p>
            <p>⏱ Travel Time: {time} mins</p>
          </div>
        )}

        {/* Suggested Plan */}
        {difference < 0 && suggestedPlan.length > 0 && (
          <div className="mt-6 bg-white/20 p-4 rounded-xl text-left">
            <h3 className="font-semibold mb-2">
              💡 Suggested Cheaper Plan:
            </h3>

            {suggestedPlan.map((item, index) => (
              <p key={index}>
                {item.name}: ₹{item.cost}
              </p>
            ))}

            <p className="mt-2 font-bold">
              New Total: ₹{suggestedTotal}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Calculator;