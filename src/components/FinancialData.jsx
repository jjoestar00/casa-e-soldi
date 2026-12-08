import { useState, useEffect } from "react";

function FinancialData() {
  const [dati, setDati] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
      .then((response) => response.json())
      .then((data) => {
        setDati(data);
      });
  }, []);

  return (
    <div className="card">
      <h2>Dati finanziari</h2>

      {dati && (
        <div>
          <p>ID: {dati.id}</p>
          <p>Titolo: {dati.title}</p>
          <p>Completato: {dati.completed ? "Sì" : "No"}</p>
        </div>
      )}
    </div>
  );
}

export default FinancialData;