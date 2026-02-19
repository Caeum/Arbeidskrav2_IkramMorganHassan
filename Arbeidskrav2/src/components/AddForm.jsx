import { useState } from "react"


function AddForm({ onAdd }) {
  const [name, setName] = useState("")
  const [quantity, setQuantity] = useState("")
  const [error, setError] = useState("")

  function handleSubmit(e) {
    e.preventDefault()
    
    const trimmedName = name.trim();
    const qtyNumber = Number(quantity);
    
    if (!trimmedName && !quantity) {
    setError("Du må fylle ut både vare og antall");
    return;
    }
    if (!trimmedName) {
    setError("Du mangler varenavn");
    return;
    }
    if (!quantity) {
    setError("Du mangler antall");
    return;
    }
    if (!Number.isInteger(qtyNumber) || qtyNumber < 1) {
    setError("Antall må være et tall som er 1 eller mer");
    return;
    }

  setError("");
  onAdd(trimmedName, qtyNumber);
  setName("");
  setQuantity("");
  console.log(name, quantity)
  }

  return (
    <section aria-label="Legg til vare">
      <form onSubmit={handleSubmit}>
        <label>
          Vare
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </label>

        <label>
          Antall
          <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
        </label>

        <button type="submit">Legg til vare</button>
        {error ? <p role="alert">{error}</p> : null}
      </form>
    </section>
  );
}

export default AddForm
