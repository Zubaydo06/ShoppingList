import { useState } from "react";

export default function AddListModal({ onClose, onSubmit }) {
  const [name, setName] = useState("");

  function handleSubmit() {
    onSubmit(name);
    onClose();
  }

  return (
    <div style={{
      position: "fixed",
      top: 0, left: 0, right: 0, bottom: 0,
      background: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <div style={{
        background: "white",
        padding: 20,
        borderRadius: 8,
        width: 300
      }}>
        <h3>Add Shopping List</h3>
        
        <input 
          placeholder="List name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <button onClick={handleSubmit}>Add</button>
        <button onClick={onClose} style={{ marginLeft: 10 }}>Cancel</button>
      </div>
    </div>
  );
}
