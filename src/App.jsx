import React, { useState } from "react";
import Phase1 from "./Component/Phase1";
import Phase2 from "./Component/Phase2";
import Phase3 from "./Component/Phase3";
import Result from "./Component/Result";
import "./App.css";

const App = () => {
  const [phase, setPhase] = useState(1);
  const [inputs, setInputs] = useState({
    bhk: "",
    rooms: [],
    package: "",
  });
  const [result, setResult] = useState(null);

  const nextPhase = () => setPhase((prev) => prev + 1);
  const previousPhase = () => setPhase((prev) => prev - 1);

  const handleInputChange = (input) => {
    setInputs({ ...inputs, ...input });
  };

  const calculateCost = () => {
    let baseCost = 50000;

    if (inputs.bhk === "2BHK") baseCost = 100000;
    if (inputs.bhk === "3BHK") baseCost = 150000;
    if (inputs.bhk === "4BHK+") baseCost = 200000;
    if (inputs.bhk === "5BHK+") baseCost = 250000;

    const roomCost = inputs.rooms.length * 10000;

    let packageMultiplier = 1;
    if (inputs.package === "Premium") packageMultiplier = 1.5;
    if (inputs.package === "Luxury") packageMultiplier = 2;

    const totalCost = (baseCost + roomCost) * packageMultiplier;

    setResult(totalCost);
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">Interior Design Cost Calculator</h1>

        {phase === 1 && (
          <Phase1
            nextPhase={nextPhase}
            handleInputChange={handleInputChange}
          />
        )}

        {phase === 2 && (
          <Phase2
            nextPhase={nextPhase}
            previousPhase={previousPhase}
            handleInputChange={handleInputChange}
          />
        )}

        {phase === 3 && (
          <Phase3
            calculateCost={calculateCost}
            previousPhase={previousPhase}
            handleInputChange={handleInputChange}
          />
        )}

        {result && <Result cost={result} />}
      </div>
    </div>
  );
};

export default App;
