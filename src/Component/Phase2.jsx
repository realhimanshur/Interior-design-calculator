import React, { useState } from "react";

const Phase2 = ({ nextPhase, previousPhase, handleInputChange }) => {
  const [rooms, setRooms] = useState([]);

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    setRooms((prev) =>
      checked ? [...prev, value] : prev.filter((room) => room !== value)
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleInputChange({ rooms });
    nextPhase();
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2 className="section-title">
        Step 2: Select Rooms to Design
      </h2>

      <div className="checkbox-grid">
        {["Living Room", "Bedroom", "Kitchen", "Bathroom"].map((room) => (
          <label key={room} className="checkbox-card">
            <input
              type="checkbox"
              value={room}
              onChange={handleCheckboxChange}
            />
            <span className="checkbox-text">{room}</span>
          </label>
        ))}
      </div>

      <div className="button-row">
        <button
          type="button"
          onClick={previousPhase}
          className="secondary"
        >
          ← Back
        </button>

        <button type="submit" className="primary">
          Next →
        </button>
      </div>
    </form>
  );
};

export default Phase2;   