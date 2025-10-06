import React, { useState } from "react";

function SimpleForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Imię:", name);
    console.log("Email:", email);
    // tu możesz dodać dalszą logikę, np. wysłanie danych do API
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Imię:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <button type="submit">Wyślij</button>
    </form>
  );
}

export default SimpleForm;
