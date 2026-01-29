import React, { useState } from "react";
import API from "../services/api";

function ContactForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    city: "",
  });

  const submitHandler = async (e) => {
    e.preventDefault();
    await API.post("/contacts", form);
    alert("Contact form submitted");
    setForm({ fullName: "", email: "", mobile: "", city: "" });
  };

  return (
    <form onSubmit={submitHandler}>
      <h2>Contact Us</h2>

      <input placeholder="Full Name" value={form.fullName}
        onChange={(e) => setForm({ ...form, fullName: e.target.value })} required />

      <input placeholder="Email" value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })} required />

      <input placeholder="Mobile" value={form.mobile}
        onChange={(e) => setForm({ ...form, mobile: e.target.value })} required />

      <input placeholder="City" value={form.city}
        onChange={(e) => setForm({ ...form, city: e.target.value })} required />

      <button type="submit">Submit</button>
    </form>
  );
}

export default ContactForm;
