
import { useState, useEffect } from "react";

function FinancialData() {
  const [dati, setDati] = useState(null);
  const [errore, setErrore] = useState(null);

  useEffect(() => {
    async function caricaDati() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/todos/1"
        );

        if (!response.ok) {
          throw new Error("Errore nella risposta del server");
        }

        const data = await response.json();

        setDati(data);
        
        //in caso di errore
      } catch (error) {
        setErrore(error.message);
      }
    }

    caricaDati();
  }, []);

  return (
    <div className="card">
      <h2>Dati finanziari</h2>

      {errore && <p>Attenzione: {errore}</p>}

      {dati && (
        <div>
          <p>ID: {dati.id}</p>
          <p>Titolo: {dati.title}</p>
          <p>
            Completato: {dati.completed ? "Sì" : "No"}
          </p>
        </div>
      )}
    </div>
  );
}

export default FinancialData;
