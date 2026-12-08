import { createContext, useState } from "react";

const SalaryContext = createContext();

export function SalaryProvider({ children }) {
  const [stipendio, setStipendio] = useState(0);

  return (
    <SalaryContext.Provider value={{ stipendio, setStipendio }}>
      {children}
    </SalaryContext.Provider>
  );
}

export default SalaryContext;