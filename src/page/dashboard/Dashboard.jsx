import React from "react";
import "./dashboard.css";

export const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <div className="dashboard-cards">

        <div className="card">
          <span>Total Task</span>
          <h5>5</h5>
        </div>

        <div className="card">
          <span>Total Staff</span>
          <h5>5</h5>
        </div>

      </div>
    </div>
  );
};