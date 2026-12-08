import SalaryContext from "../context/SalaryContext";
import { useContext, useEffect } from "react";

function SalaryCalculator (){

const { stipendio, setStipendio } = useContext(SalaryContext);
const stipendioNetto = stipendio * 0.75;
const trattenute = stipendio * 0.25;

useEffect(() => {
  console.log("Calcolatore caricato!");
}, []);


return (
  <div className="card">
    <h2>Calcolatore stipendio</h2>

    <input
      type="number"
      placeholder="Inserisci stipendio lordo"
      value={stipendio}
      onChange={(event) => setStipendio(Number(event.target.value))}
    />

    <h2>Lordo: {stipendio} €</h2>

    <p>Trattenute (25%): {trattenute} €</p>

    <h2>Netto stimato: {stipendioNetto} €</h2>
  </div>
);


}

export default SalaryCalculator;