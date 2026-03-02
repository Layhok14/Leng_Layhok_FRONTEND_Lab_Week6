import { useState } from 'react'
import './App.css'

function App() {
  const [id,setId] = useState(null)
  const [items, setItems] = useState(()=>{
    const getData = localStorage.getItem("name_lst")
    return getData ? JSON.parse(getData) : [{name: "John", id:1},{name:"Arili",id:2}]
  });

  const deleteItem = (id) => {
    // Task: Use .filter() to remove the item.
    const updated = items.filter(data=>data.id!=Number(id))
    setItems(updated)
    localStorage.setItem("name_lst",JSON.stringify(updated))
    // Task: Update localStorage with the new filtered array.
  };
  return(
    <div>
      <h1>Delete data from local storage</h1>
      <input placeholder='Enter the id to delete' onChange={(e)=>setId(e.target.value)}/>
      <button onClick={()=>deleteItem(id)}>Delete</button>
      <p>List of name and id</p>
      <ul>
        {
          items.map(item=><li key={item.id}>Name: {item.name}, id:{item.id}</li>)
        }
      </ul>
    </div>
  )
}


export default App
