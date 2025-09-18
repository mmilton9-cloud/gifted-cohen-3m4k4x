import React from "react";
import InputForm from "./components/InputForm";
import Report from "./components/Report";
import "./styles.css";

function App() {
  return (
    <div className="App">
      <header>
        <h1>Retirement "What-If" Scenario Planner</h1>
      </header>
      <main>
        <InputForm />
        <Report />
      </main>
    </div>
  );
}

export default App;
