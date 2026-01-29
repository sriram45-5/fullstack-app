import React, { useEffect, useState } from "react";
import API from "../services/api";

function Projects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    API.get("/projects").then((res) => setProjects(res.data));
  }, []);

  return (
    <div>
      <h2>Our Projects</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {projects.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ccc", padding: "10px", width: "250px" }}>
            <img
              src={`http://localhost:5000/uploads/${p.image}`}
              alt={p.name}
              width="100%"
            />
            <h4>{p.name}</h4>
            <p>{p.description}</p>
            <button>Read More</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
