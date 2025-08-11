import React from "react";
import PlayerList from "./Components/Playerlist";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <div className="App">
      <h1 className="text-center mt-4">Football Players</h1>
      <PlayerList />
    </div>
  );
}

export default App;
