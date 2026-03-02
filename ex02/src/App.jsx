import { useState } from 'react'
import './App.css'
const AlertBox = ({ type, message }) => {
  // Task: Create a variable that switches Tailwind classes
  // if type is "error" (red), "success" (green), or "warning" (yellow).
  return <div className={`p-4 rounded-lg ${type=='error'? "bg-red-500": type=="success"? "bg-green-500":"bg-amber-300"}`}>{message}</div>;

};

function App() {  
  const [type,setType] = useState()
  return (
      <div>
        <label>Choose a status: </label>
        <select name='type' id='type-select'>
          <option value={""}> Choose a status</option>
          <option value={'error'} onClick={(e)=> setType(e.target.value)}>error</option>
          <option value={'success'} onClick={(e)=> setType(e.target.value)}>success</option>
          <option value={'warning'} onClick={(e)=> setType(e.target.value)}>warning</option>
        </select>
        <AlertBox type={type} message={type}/>
      </div>

  )
}

export default App
