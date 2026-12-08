import Header from "./components/Header";
import Card from "./components/Card";
import "./App.css";
import SalaryCalculator from "./components/SalaryCalculator";
import FinancialData from "./components/FinancialData";



function App() {
  return (
    <>
      <Header
        titolo="Casa e Soldi"
        sottotitolo="Impara a gestire i tuoi soldi, il lavoro e la casa"
      />
      <main>
  <div className="cards-container">
      <Card titolo="Stipendio" descrizione="Scopri RAL, stipendio netto e contratti." />

      <Card titolo="Casa" descrizione="Scopri mutui, affitti e acquisto casa." />

      <Card titolo="Calcolatori" descrizione="Calcola rate, TAN e TAEG." />
</div>

<SalaryCalculator />
<FinancialData />

</main>

    </>
    
  );
}

export default App;