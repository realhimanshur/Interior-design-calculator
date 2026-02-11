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

      {result && (
        <div className="result-box">
          <Result cost={result} />
        </div>
      )}
    </div>
  </div>
);
