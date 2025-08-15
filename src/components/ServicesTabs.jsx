import React, { useState } from "react";
import schemesData from "../data/schemesData";
import documentsData from "../data/documentsData";
import "./ServicesTabs.css";

const ServicesTabs = () => {
  const [activeTab, setActiveTab] = useState("schemes");
  const [searchQuery, setSearchQuery] = useState("");

  const filterItems = (data) =>
    data.filter(item =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const filteredSchemes = filterItems(schemesData);
  const filteredDocuments = filterItems(documentsData);

  const renderItems = (items) => {
    if (items.length === 0) {
      return (
        <div className="empty-state">
          <p>🚫 No results found. Try a different search.</p>
        </div>
      );
    }
    return items.map((item, index) => (
      <div key={index} className="item-card">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
      </div>
    ));
  };

  return (
    <section className="services-tabs">
      <div className="tabs-header">
        <button
          className={activeTab === "schemes" ? "active" : ""}
          onClick={() => setActiveTab("schemes")}
        >
          Schemes
        </button>
        <button
          className={activeTab === "documents" ? "active" : ""}
          onClick={() => setActiveTab("documents")}
        >
          Documents
        </button>
      </div>

      {/* Search Bar */}
      <div className="search-wrapper">
        <input
          type="text"
          placeholder={`Search ${activeTab}...`}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <span className="search-icon">🔍</span>
      </div>

      {/* List */}
      <div className="items-list fade-in">
        {activeTab === "schemes"
          ? renderItems(filteredSchemes)
          : renderItems(filteredDocuments)}
      </div>
    </section>
  );
};

export default ServicesTabs;
