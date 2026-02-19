import { useState } from 'react'
import './App.css'
import ShoppingList from './components/ShoppingList'
import AddForm from './components/AddForm'

function App() {
  const ListItems = [
  {
    id:1,
    name: "melk",
    quantity: 2,
    bought: false },
    {
      id: 2,
      name: "Egg",
      quantity: 1,
      bought: true
    },
  ]

  const [items, setItems] = useState(ListItems)

  function handleToggle(id) {
    setItems( (prevItems) =>
      prevItems.map((item) =>
        item.id === id
          ? { ...item, bought: !item.bought }
          : item
      )
    )
  }

  function handleNumberChange(id, newQuantity) {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id
          ? { ...item, quantity: newQuantity }
          : item
      )
    )
  }

  function handleAdd(name, quantity) {
    const newItem = {
      id: Date.now(),
      name,
      quantity,
      bought: false,
    }
    setItems((prevItems) => [newItem, ...prevItems])
  }


  return (
    <main>
      <header>
    <h1>Handleliste</h1>
    </header>

    <section>
    <AddForm onAdd={handleAdd} />
      <ShoppingList items={items} onToggle={handleToggle} onQtyChange={handleNumberChange} />
    </section>
    </main>
  )
}

export default App
