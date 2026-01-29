import React, { useState } from "react";
import API from "../services/api";

function Newsletter() {
  const [email, setEmail] = useState("");

  const subscribe = async () => {
    await API.post("/subscribers", { email });
    alert("Subscribed successfully");
    setEmail("");
  };

  return (
    <div>
      <h2>Newsletter</h2>
      <input
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={subscribe}>Subscribe</button>
    </div>
  );
}

export default Newsletter;
