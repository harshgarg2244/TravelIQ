import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useContext, useEffect, useState } from "react";
import { TravelContext } from "../context/TravelContext";
import L from "leaflet";
import "leaflet-routing-machine";

// 🔥 ROUTING COMPONENT
function Routing({ planData, activityCoords, userPos }) {
  const map = useMap();

  useEffect(() => {
    if (!planData?.activities || !userPos) return;

    const waypoints = [
      L.latLng(userPos[0], userPos[1]), // Start from user
      ...planData.activities
        .map((item) => activityCoords[item.name])
        .filter(Boolean)
        .map((coord) => L.latLng(coord[0], coord[1])),
    ];

    if (waypoints.length < 2) return;

    const control = L.Routing.control({
      waypoints,
      routeWhileDragging: false,
      show: false,
      addWaypoints: false,
      draggableWaypoints: false,
      createMarker: () => null,
      lineOptions: {
        styles: [{ color: "red", weight: 6 }],
      },
    }).addTo(map);

    // 🔥 Auto zoom to route
    const group = L.featureGroup(
      waypoints.map((wp) => L.marker(wp))
    );
    map.fitBounds(group.getBounds());

    return () => map.removeControl(control);
  }, [planData, userPos]);

  return null;
}

// 🌍 MAIN MAP COMPONENT
function MapView() {
  const { city, planData } = useContext(TravelContext);
  const [userPos, setUserPos] = useState(null);

  // 📍 LIVE LOCATION TRACKING
  useEffect(() => {
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        setUserPos([pos.coords.latitude, pos.coords.longitude]);
      },
      (err) => console.log(err),
      { enableHighAccuracy: true }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  // 🌍 Cities
  const cityCoords = {
    Rishikesh: [30.0869, 78.2676],
    Delhi: [28.6139, 77.2090],
    Manali: [32.2432, 77.1892],
  };

  // 📍 Activities
  const activityCoords = {
    Rafting: [30.1200, 78.3000],
    Camping: [30.1500, 78.3200],
    Bungee: [30.0830, 78.2600],
    Aarti: [30.0860, 78.2680],
    Temple: [30.1270, 78.3325],
    Yoga: [30.1000, 78.2900],
    "Cafe Visit": [30.1100, 78.2800],
    "Kunjapuri Temple": [30.1230, 78.3100],
    Waterfalls: [30.1400, 78.3500],
    "Thano Forest": [30.1800, 78.2700],
  };

  const position = cityCoords[city];

  return (
    <div>

      {/* 🚀 NAVIGATION BUTTON */}
      <button
        onClick={() => alert("Navigation Started 🚀")}
        className="mb-3 px-4 py-2 bg-green-600 text-white rounded"
      >
        Start Navigation
      </button>

      <MapContainer
        center={position}
        zoom={13}
        style={{ height: "400px", width: "100%" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* 🌍 City */}
        <Marker position={position}>
          <Popup>{city}</Popup>
        </Marker>

        {/* 📍 Activities */}
        {planData?.activities?.map((item, index) => {
          const coords = activityCoords[item.name];
          if (!coords) return null;

          return (
            <Marker key={index} position={coords}>
              <Popup>{item.name}</Popup>
            </Marker>
          );
        })}

        {/* 📍 USER LOCATION */}
        {userPos && (
          <Marker position={userPos}>
            <Popup>You are here 📍</Popup>
          </Marker>
        )}

        {/* 🛣 ROUTE */}
        <Routing
          planData={planData}
          activityCoords={activityCoords}
          userPos={userPos}
        />
      </MapContainer>
    </div>
  );
}

export default MapView;