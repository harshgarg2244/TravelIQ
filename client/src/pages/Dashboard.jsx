import { useContext } from "react";
import { TravelContext } from "../context/TravelContext";
import MapView from "../components/MapView";

function Dashboard() {
  const { city, setCity } = useContext(TravelContext);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">

      <h1 className="text-3xl font-bold mb-4">TravelIQ Dashboard</h1>

      {/* 🌍 City Selector */}
      <select
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="mb-4 p-2 rounded border"
      >
        <option value="Rishikesh">Rishikesh</option>
        <option value="Delhi">Delhi</option>
        <option value="Manali">Manali</option>
      </select>

      {/* 🗺 Map */}
      <div className="w-[400px]">
        <MapView />
      </div>
    </div>
  );
}

export default Dashboard;