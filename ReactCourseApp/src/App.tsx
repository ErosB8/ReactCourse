import ListGroup from "./components/ListGroup";

function App() {
  let items = ["Buenos Aires", "Córdoba", "Mendoza", "San Luis", "Ushuaia"];

  return (
    <div>
      <ListGroup items={items} heading="Cities"></ListGroup>
    </div>
  );
}

export default App;
