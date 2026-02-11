import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import "./PincodeDetails.css";

const PincodeDetails = () => {
  const details = useSelector((state) => state.details) || [];
  const [filter, setFilter] = useState("");
  const { pincode } = useParams();

  const filteredData = details.filter((item) =>
    item.Name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="container">
      <h2>Pincode: {pincode}</h2>

      <p className="message">
        <strong>Message:</strong> Number of pincode(s) found: {details.length}
      </p>

      <div className="filter-box">
        <input
          type="text"
          placeholder="🔍 Filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      <div className="grid">
        {filteredData.map((item, index) => (
          <div className="card" key={index}>
            <p><strong>Name:</strong> {item.Name}</p>
            <p><strong>Branch Type:</strong> {item.BranchType}</p>
            <p><strong>Delivery Status:</strong> {item.DeliveryStatus}</p>
            <p><strong>District:</strong> {item.District}</p>
            <p><strong>Division:</strong> {item.Division}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PincodeDetails;