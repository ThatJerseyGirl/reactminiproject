import { useState } from "react";
import { data } from "./data.js";
import CreatureList from "./CreatureList.jsx";
import "./App.css";

function App() {
  const [showCreatures, setShowCreatures] = useState(false);

  return (
    <main className="app">
      <h1>Creatures of Eldoria</h1>

      {showCreatures ? (
        <CreatureList creatures={data} />
      ) : (
        <button onClick={() => setShowCreatures(true)}>
          Click here to see the creatures!
        </button>
      )}
    </main>
  );
}

export default App;