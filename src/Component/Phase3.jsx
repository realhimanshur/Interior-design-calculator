import React, { useState } from "react";

const Phase3 = ({ calculateCost, previousPhase, handleInputChange }) => {
  const [packageType, setPackageType] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    handleInputChange({ package: packageType });
    calculateCost();
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2 className="section-title">
        Step 3: Select Package
      </h2>

      <select
        value={packageType}
        onChange={(e) => setPackageType(e.target.value)}
        required
        className="input-field"
      >
        <option value="" disabled>
          Select Package
        </option>
        <option value="Standard">Standard</option>
        <option value="Premium">Premium</option>
        <option value="Luxury">Luxury</option>
      </select>

      <div className="button-row">
        <button
          type="button"
          onClick={previousPhase}
          className="secondary"
        >
          ← Back
        </button>

        <button type="submit" className="primary">
          Calculate 💰
        </button>
      </div>
    </form>
  );
};

export default Phase3;   