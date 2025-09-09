import Alert from "./components/Alert";
//import ListGroup from "./components/ListGroup";

function App() {
  return (
    <div>
      <Alert>
        Hello <span>World</span>
      </Alert>
    </div>
  );
  //let items = ["Buenos Aires", "Córdoba", "Mendoza", "San Luis", "Ushuaia"];

  //const handleSelectItem = (item: string) => {
  //  console.log(item);
  //};

  //return (
  //  <div>
  //    <ListGroup
  //      items={items}
  //      heading="Cities"
  //      onSelectItem={handleSelectItem}
  //    ></ListGroup>
  //  </div>
  //);
}

export default App;
