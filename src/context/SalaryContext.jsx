import { createContext, useState, useEffect } from "react";

const SalaryContext = createContext();

export function SalaryProvider({ children }) {

  const [stipendio, setStipendio] = useState(() => {
    return Number(localStorage.getItem("stipendio")) || 0;
  });

  useEffect(() => {
    localStorage.setItem("stipendio", stipendio);
  }, [stipendio]);

  return (
    <SalaryContext.Provider value={{ stipendio, setStipendio }}>
      {children}
    </SalaryContext.Provider>
  );
}

export default SalaryContext;