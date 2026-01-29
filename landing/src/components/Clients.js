import React, { useEffect, useState } from "react";
import API from "../services/api";

function Clients() {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    API.get("/clients").then((res) => setClients(res.data));
  }, []);

  return (
    <div>
      <h2>Happy Clients</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {clients.map((c) => (
          <div key={c.id} style={{ border: "1px solid #ccc", padding: "10px", width: "250px" }}>
            <img
              src={`http://localhost:5000/uploads/${c.image}`}
              alt={c.name}
              width="100%"
            />
            <p>{c.description}</p>
            <h4>{c.name}</h4>
            <small>{c.designation}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Clients;
