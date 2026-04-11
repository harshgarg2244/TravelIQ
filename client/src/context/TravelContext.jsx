import { createContext, useState } from "react";

export const TravelContext = createContext();

export const TravelProvider = ({ children }) => {
  const [planData, setPlanData] = useState(null);
  const [city, setCity] = useState("Rishikesh");

  return (
    <TravelContext.Provider value={{ planData, setPlanData, city, setCity }}>
      {children}
    </TravelContext.Provider>
  );
};