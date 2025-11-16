import React, { useState } from "react";
import "./App.css";

function App() {
  // Default data
  const defaultLists = [
    { id: 1, name: "Groceries" },
    { id: 2, name: "Electronics" },
  ];

  const [lists, setLists] = useState(defaultLists);
  const [showModal, setShowModal] = useState(false);
  const [newListName, setNewListName] = useState("");

  // Add new list
  function handleAddList() {
    const newList = {
      id: Date.now(),
      name: newListName,
    };

    setLists([...lists, newList]);
    setShowModal(false);
    setNewListName("");
  }

  // Delete list
  function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this list?")) {
      setLists(lists.filter((list) => list.id !== id));
    }
  }

  return (
    <div className="App">
      <h1>Shopping Lists</h1>

      {/* Add new list button */}
      <button onClick={() => setShowModal(true)}>Add New List</button>

      {/* Tiles */}
      <div className="tile-container">
        {lists.map((list) => (
          <div key={list.id} className="tile">
            <h3>{list.name}</h3>

            <button
              onClick={() => alert("Navigate to detail route (not required here)")}
            >
              Open
            </button>

            <button onClick={() => handleDelete(list.id)}>Delete</button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h2>Add New Shopping List</h2>

            <input
              placeholder="List name"
              value={newListName}
              onChange={(e) => setNewListName(e.target.value)}
            />

            <button onClick={handleAddList}>Create</button>
            <button onClick={() => setShowModal(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
