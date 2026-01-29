import React, { useState } from "react";
import API from "../services/api";

function AddProject() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("image", image);

    try {
      await API.post("/projects", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      alert("Project added successfully");
      setName("");
      setDescription("");
      setImage(null);
    } catch (err) {
      alert("Error adding project");
      console.error(err);
    }
  };

  return (
    <form onSubmit={submitHandler}>
      <h2>Add Project</h2>

      <input
        type="text"
        placeholder="Project Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <br /><br />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <br /><br />

      <input
        type="file"
        onChange={(e) => setImage(e.target.files[0])}
        required
      />

      <br /><br />

      <button type="submit">Add Project</button>
    </form>
  );
}

export default AddProject;
