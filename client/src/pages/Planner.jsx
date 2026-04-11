import { useState, useContext } from "react";
import { TravelContext } from "../context/TravelContext";
import { useNavigate } from "react-router-dom";

function Planner() {
  const [days, setDays] = useState("");
  const [interest, setInterest] = useState("");
  const [plan, setPlan] = useState([]);

  const { setPlanData } = useContext(TravelContext);
  const navigate = useNavigate();

  const generatePlan = () => {
    let itinerary = [];

    if (interest === "adventure") {
      itinerary = [
        { name: "Rafting", cost: 1500 },
        { name: "Camping", cost: 1200 },
        { name: "Bungee", cost: 3000 },
      ];
    } 
    else if (interest === "mixed") {
      itinerary = [
        { name: "Rafting", cost: 1500 },
        { name: "Aarti", cost: 200 },
        { name: "Cafe Visit", cost: 800 },
      ];
    }
    else if (interest === "offbeats") {
      itinerary = [
        { name: "Kunjapuri Temple", cost: 300 },
        { name: "Waterfalls", cost: 200 },
        { name: "Thano Forest", cost: 400 },
      ];
    }
    else {
      itinerary = [
        { name: "Aarti", cost: 200 },
        { name: "Temple", cost: 100 },
        { name: "Yoga", cost: 500 },
      ];
    }

    const finalPlan = itinerary.slice(0, days);

    setPlan(finalPlan);

    setPlanData({
      days: Number(days),
      interest,
      activities: finalPlan,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-lg w-[350px]">

        <h1 className="text-2xl font-bold text-center mb-6">
          AI Travel Planner
        </h1>

        <input
          type="number"
          placeholder="Enter no of days"
          value={days}
          onChange={(e) => setDays(e.target.value)}
          className="w-full border p-2 mb-4 rounded"
        />

        <select
          onChange={(e) => setInterest(e.target.value)}
          className="w-full border p-2 mb-4 rounded"
        >
          <option value="">Select Interest</option>
          <option value="adventure">Adventure</option>
          <option value="spiritual">Spiritual</option>
          <option value="mixed">Mixed</option>
          <option value="offbeats">OFFbeats</option>
        </select>

        <button
          onClick={generatePlan}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Generate Plan
        </button>

        {plan.length > 0 && (
          <div className="mt-6">
            <h2>Your Plan:</h2>

            {plan.map((item, index) => (
              <p key={index}>
                Day {index + 1}: {item.name} (₹{item.cost})
              </p>
            ))}

            <button
              onClick={() => navigate("/calculator")}
              className="mt-4 w-full bg-green-600 text-white py-2 rounded"
            >
              Calculate Cost →
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default Planner;