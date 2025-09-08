function ListGroup() {
  const items = ["Buenos Aires", "Córdoba", "Mendoza", "San Luis", "Ushuaia"];

  return (
    <>
      <h1>List</h1>
      {items.length === 0 && <p>No Items found</p>}
      <ul className="list-group">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
