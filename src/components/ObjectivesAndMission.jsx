import React from "react";
import "./ObjectivesAndMission.css";

const ObjectivesAndMission = () => {
  const objectives = [
    "Bridge the digital divide in rural areas.",
    "Promote financial inclusion through digital services.",
    "Provide last-mile access to e-governance.",
    "Enhance digital literacy among rural citizens."
  ];

  const mission = [
    "Deliver government and private services efficiently.",
    "Empower rural communities with technology.",
    "Facilitate transparent and accountable governance.",
    "Create employment opportunities in rural areas."
  ];

  return (
    <section className="objectives-mission" id="objectives">
      <h2 className="section-title">Our Objectives & Mission</h2>

      <div className="content-wrapper">
        {/* Objectives */}
        <div className="column">
          <h3>Objectives</h3>
          <ul>
            {objectives.map((obj, index) => (
              <li key={index}>
                <span className="icon">✅</span> {obj}
              </li>
            ))}
          </ul>
        </div>

        {/* Mission */}
        <div className="column">
          <h3>Mission</h3>
          <ul>
            {mission.map((item, index) => (
              <li key={index}>
                <span className="icon">🚀</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ObjectivesAndMission;
