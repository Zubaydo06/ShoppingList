import { useState } from "react";
import ShoppingListTile from "../components/ShoppingListTile";
import AddListModal from "../components/AddListModal";

const initialLists = [
  { id: 1, name: "Groceries" },
  { id: 2, name: "Electronics" },
  { id: 3, name: "Pharmacy" },
];

export default function ShoppingListOverview() {
  const [lists, setLists] = useState(initialLists);
  const [showModal, setShowModal] = useState(false);

  function addList(name) {
    const newList = { id: Date.now(), name };
    setLists([...lists, newList]);
  }

  function deleteList(id) {
    if (window.confirm("Do you really want to delete this list?")) {
      setLists(lists.filter((list) => list.id !== id));
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Shopping Lists</h1>

      <button onClick={() => setShowModal(true)}>Add New List</button>

      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        {lists.map((list) => (
          <ShoppingListTile
            key={list.id}
            list={list}
            onDelete={deleteList}
          />
        ))}
      </div>

      {showModal && (
        <AddListModal
          onClose={() => setShowModal(false)}
          onSubmit={addList}
        />
      )}
    </div>
  );
}
