import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("your name: " + name);
  };
  return (
    <form onSubmit={handleSubmit}>
      <h2>Simple Form</h2>
      <input
        type="text"
        placeholder="Enter Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}
