import { useState } from 'react'
import './App.css'

function App() {
  const [list, setList] = useState(()=>{
    const getData = localStorage.getItem("veg_data")
    return getData ? JSON.parse(getData): ["Tomato","Banana","Apple","Potato"]
  }); // This should come from Local Storage
  const [searchTerm, setSearchTerm] = useState("");

  // Task: Create a filteredList variable using list.filter()
  const filteredList = list.filter(val=>val.includes(searchTerm))

// before mapping it to the UI.
  return(
    <div>
      <h1>Searching</h1>
      <input placeholder='Search to filter the list.' onChange={(e)=>setSearchTerm(e.target.value)}/>
      <p>List:</p>
      <ul>
        {
          filteredList.map((val,ind)=><li key={ind}>{val}</li>)
        }
      </ul>
    </div>
  )
}


export default App
