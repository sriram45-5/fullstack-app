import React, { useState } from "react";
import API from "../services/api";

function AddClient() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [designation, setDesignation] = useState("");
  const [image, setImage] = useState(null);

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("designation", designation);
    formData.append("image", image);

    try {
      await API.post("/clients", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Client added successfully");
      setName("");
      setDescription("");
      setDesignation("");
      setImage(null);
    } catch (error) {
      console.error(error);
      alert("Error adding client");
    }
  };

  return (
    <form onSubmit={submitHandler} style={{ marginTop: "30px" }}>
      <h2>Add Client</h2>

      <input
        type="text"
        placeholder="Client Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <br /><br />

      <textarea
        placeholder="Client Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <br /><br />

      <input
        type="text"
        placeholder="Designation (e.g. CEO)"
        value={designation}
        onChange={(e) => setDesignation(e.target.value)}
        required
      />

      <br /><br />

      <input
        type="file"
        onChange={(e) => setImage(e.target.files[0])}
        required
      />

      <br /><br />

      <button type="submit">Add Client</button>
    </form>
  );
}

export default AddClient;
