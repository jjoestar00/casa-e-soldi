import SalaryCalculator from "../components/SalaryCalculator";

function Stipendio() {
  return (
    <div>
      <div className="card">
        <h1>Gestione dello stipendio</h1>
        <p>Scopri RAL, stipendio netto e contratti</p>
      </div>

      <SalaryCalculator />
    </div>
  );
}

export default Stipendio;