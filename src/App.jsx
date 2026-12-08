
import Header from "./components/Header";
import "./App.css";
import SalaryCalculator from "./components/SalaryCalculator";
import FinancialData from "./components/FinancialData";
import { SalaryProvider } from "./context/SalaryContext";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Stipendio from "./pages/Stipendio";
import Casa from "./pages/Casa";

function App() {
  return (
     <SalaryProvider>
    <BrowserRouter>
      <Header
        titolo="Casa e Soldi"
        sottotitolo="Impara a gestire i tuoi soldi, il lavoro e la casa"
      />

      <main>
        <nav>
  <Link to="/">Home</Link>
  <Link to="/stipendio">Stipendio</Link>
  <Link to="/casa">Casa</Link>
</nav>
        <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/stipendio" element={<Stipendio />} />
  <Route path="/casa" element={<Casa />} />
</Routes>
      </main>
    </BrowserRouter>
   </SalaryProvider>
  );
}

export default App;
