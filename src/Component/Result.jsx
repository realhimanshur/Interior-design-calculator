import React from "react";

const Result = ({ cost }) => {
  const formattedCost = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(cost);

  return (
    <div className="result-card">
      <h2>Your Estimated Interior Cost</h2>
      <p className="price">{formattedCost}</p>
      <p className="note">
        *Final pricing may vary based on site conditions and customization.
      </p>
    </div>
  );
};

export default Result;
