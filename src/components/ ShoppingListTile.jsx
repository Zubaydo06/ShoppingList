import { Link } from "react-router-dom";

export default function ShoppingListTile({ list, onDelete }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: 20,
      width: 200,
      borderRadius: 8
    }}>
      <h3>{list.name}</h3>
      <Link to={`/shopping-lists/${list.id}`}>Open</Link>

      <br /><br />
      <button onClick={() => onDelete(list.id)}>Delete</button>
    </div>
  );
}
