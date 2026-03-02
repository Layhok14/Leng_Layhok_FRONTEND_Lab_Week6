import { useState } from 'react'
import './App.css'

function App() {
  const [items, setItems] = useState([]); 
  const [val, setVal] = useState("");
  
  const update = () => {
    if (val.trim() !== "") {
      setItems([...items, val]);
      setVal("");
    }
  }
  
  return (
    <div className="p-5">
      <input 
        placeholder='input to inbox' 
        value={val}
        onChange={(e) => setVal(e.target.value)}
      />
      <button onClick={() => update()}>Add</button>
      <h1 className="text-xl font-bold">Inbox</h1>
      {
        (items.length === 0) ? <p>No message found.</p> : 
        <ul>
          {items.map((item, index) => 
            <li key={index}>{item}</li>
          )}
        </ul>
      }
    </div>
  );
} 

export default App