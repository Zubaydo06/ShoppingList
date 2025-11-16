import { useParams } from "react-router-dom";

export default function ShoppingListDetail() {
  const { id } = useParams();

  return (
    <div style={{ padding: 20 }}>
      <h1>Shopping List Detail: {id}</h1>
      <p>This is where items would be listed.</p>
    </div>
  );
}
