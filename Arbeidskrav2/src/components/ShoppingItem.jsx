

function ShoppingItem({ item, onToggle, onQtyChange }) {
    return (
         <li>
            <label>
              <input type="checkbox" checked={item.bought} onChange={() => onToggle(item.id)} />
              {item.name}
            </label>

            <label>
            Antall
                <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => {
                    const value = Number(e.target.value);
                    if (value >= 1) {
                        onQtyChange(item.id, value);
         }
        }}
        />
            </label>
          </li>
    )
}

export default ShoppingItem