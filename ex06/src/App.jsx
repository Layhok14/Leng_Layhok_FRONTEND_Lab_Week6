import { useState } from 'react'
import './App.css'
const TaskForm = ({ onAdd }) => {
  const [inputValue, setInputValue] = useState("");
  const handleSubmit = () => {
    // Task: Call onAdd with an object { id: Date.now(), text: inputValue }
    const newTask = {id:Date.now(),val:inputValue}
    onAdd(newTask)
    // Task: Clear the input after adding 
    setInputValue("")
   // Task: Save the list to the localstorage
   const getLocal = localStorage.getItem("data")
   const oldData = getLocal ? JSON.parse(getLocal): []
   const updatedLst = [...oldData,newTask]
   localStorage.setItem("data",JSON.stringify(updatedLst))
  };
  return(
    <div>
    <input placeholder='Enter the item to add' onChange={(e)=>setInputValue(e.target.value)}/>
    <button onClick={()=>handleSubmit()}>Submit</button>
    </div>
  )
};
function App() {
  const updateList = localStorage.getItem("data")
  const [taskLst,setTaskLst] = useState(()=>{
      return updateList ? JSON.parse(updateList): []
    })
  const addTask = (taskName)=>{
    setTaskLst([...taskLst,taskName])
  }
  return (
    <div>
      <h1>List Testing</h1>
      <TaskForm onAdd={addTask}/>
      {taskLst.length > 0 ?(
      <ul>
        {
          taskLst.map((val,index)=><li key={index}>Value: {val.val}, id: {val.id}</li>)
        }
      </ul>  
      ):
      (<p>No tasks yet. Add one above!</p>)
      }
    </div>  
  )
}

export default App
