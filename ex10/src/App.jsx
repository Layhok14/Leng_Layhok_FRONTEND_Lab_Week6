import { useState,useEffect } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState(()=>{
    const getData = localStorage.getItem("my_storage_key")
    return getData ? JSON.parse(getData): []
  });
  const [input,setInput] = useState("")
  // Task: Setup a useEffect that watches [data].
  useEffect(()=>{
    localStorage.setItem("my_storage_key",JSON.stringify(data))
  },[data])
  const addItem = (newItem)=>{
    if(newItem && newItem.trim()!==''){
    setData([...data,newItem])
    setInput("")
    }
  }
  // When data changes, use JSON.stringify to save to 'my_storage_key'.
  return(
    <div>
      <input placeholder='Enter key' value={input} onChange={(e)=>setInput(e.target.value)}/>
      <button onClick={()=>addItem(input)}>Add</button>
      {
        (data.length >0)?
        (<ul>
          {
            data.map((val,ind)=><li key={ind}>{val}</li>)
          }
        </ul>):(<p>Empty List</p>)
      }
    </div>
  )
}
export default App
