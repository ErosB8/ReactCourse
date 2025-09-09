import { Button } from "./components/Button";
import Alert from "./components/Alert";
import { useState } from "react";
//import ListGroup from "./components/ListGroup";

function App() {
  const [alertVisible, setAlertVisibility] = useState(false);

  return (
    <div>
      {alertVisible && (
        <Alert onClose={() => setAlertVisibility(false)}>My Alert</Alert>
      )}
      <Button onClick={() => setAlertVisibility(true)}>My Button</Button>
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

  //return (
  // <div>
  //    <Alert>
  //      Hello <span>World</span>
  //    </Alert>
  //  </div>
  //);
}

export default App;
