
import { useEffect, useState } from 'react'
import ComponentCard from './components/ComponentCard'
import Modal from './components/Modal'

export default function App() {
  const [items, setItems] = useState([])
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    fetch('/api/getComponents')
      .then(res => res.json())
      .then(setItems)
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">Component Library</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map(i => (
          <ComponentCard key={i.id} data={i} onOpen={() => setSelected(i)} />
        ))}
      </div>
      {selected && <Modal data={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
