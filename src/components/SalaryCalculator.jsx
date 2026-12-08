import { useState } from "react";


function SalaryCalculator (){

const [stipendio, setStipendio] = useState(0);

return (

  <div className="card">
    <h2>Calcolatore stipendio</h2>

    <input
      type="number"
      placeholder="Inserisci stipendio lordo"
      value={stipendio}
onChange={(event) => setStipendio(Number(event.target.value))}
    />

    <h2>{stipendio} €</h2>
  </div>
);


}

export default SalaryCalculator;