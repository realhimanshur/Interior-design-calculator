import React, { useState } from 'react';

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
    <form onSubmit={handleSubmit}>
      <h2>Select the rooms you’d like us to design</h2>
      <div>
        <label>
          <input type="checkbox" value="Living Room" onChange={handleCheckboxChange} />
          Living Room
        </label>
      </div>
      <div>
        <label>
          <input type="checkbox" value="Bedroom" onChange={handleCheckboxChange} />
          Bedroom
        </label>
      </div>
      <div>
        <label>
          <input type="checkbox" value="Kitchen" onChange={handleCheckboxChange} />
          Kitchen
        </label>
      </div>
      <div>
        <label>
          <input type="checkbox" value="Bathroom" onChange={handleCheckboxChange} />
          Bathroom
        </label>
      </div>
      <button type="button" onClick={previousPhase}>Back</button>
      <button type="submit">Next</button>
    </form>
  );
};

export default Phase2;
