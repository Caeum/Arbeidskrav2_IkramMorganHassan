
import ShoppingItem from "./ShoppingItem"

function ShoppingList({ items, onToggle, onQtyChange }) {
    return (
         <section aria-label="Handleliste">
      <ul>
        {items.map((item) => (
         <ShoppingItem key={item.id} item={item} onToggle={onToggle} onQtyChange={onQtyChange} />
        ))}
      </ul>
    </section>
    )
}

export default ShoppingList