function Card({ titolo, descrizione }) {
  return (
    <div className="card">
      <h2>{titolo}</h2>
      <p>{descrizione}</p>
    </div>
  );
}

export default Card;