import { useState } from "react";


function SalaryCalculator (){

const [stipendio, setStipendio] = useState(0);
const stipendioNetto = stipendio * 0.75;
const trattenute = stipendio * 0.25;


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
<h2>Netto stimato: {stipendioNetto} €</h2>
<p>Trattenute: {trattenute} €</p>
  </div>
);


}

export default SalaryCalculator;