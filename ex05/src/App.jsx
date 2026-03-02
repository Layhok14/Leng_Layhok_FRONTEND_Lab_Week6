import { useState } from 'react'
import './App.css'
import backupData from "./data.js"
import TaskDisplay from "./components/task_display.jsx"
function App() {
  //set the variables
  const [val,setVal] = useState({task:"",duration:""});
  const [showDuration,setShowDuration] = useState(false)
  const [tasks, setTasks] = useState(() => {
    // Task: Check localStorage for 'todo_data'.
    // Remember to use JSON.parse() safely!
    const storedData = localStorage.getItem("todo_data");
    return storedData ? JSON.parse(storedData) : backupData;
    
  });
  // Helper Functions
  const latest = tasks.length ?
  tasks.reduce((a,b)=>(a.time > b.time ? a:b)): 
  {time:0}
  // Add task
  const addTask = ()=> {
      if (!val.task || !val.duration) return
      const newTask = {
        task:val.task,
        id: tasks.length + 1,
        time: latest.time +  Number (val.duration)
      }
      const updatedTasks = [...tasks,newTask]
      setTasks(updatedTasks)
      localStorage.setItem("todo_data",JSON.stringify(updatedTasks))

      //set the input field to ""
      setVal({task:"",duration:""})
      setShowDuration(false)
  }
  return(
    <div className='flex-col justify-center my-4 max-w-3xs bg-gray-300'>
      <h1 className='text-amber-400'>To do small program.</h1>
      {/* //Add item to list part */}
      <div className='m-2 flex-col gap-2'>
        <input className='border-solid border-amber-500 border-2 p-1' 
          placeholder='Add todo task' 
          value={val.task}
          onChange={(e)=>setVal(val =>({...val, task: e.target.value}))}/>
        <button className='p-1 border-solid border-amber-300 border-2' 
        onClick={()=>setShowDuration(true)}>
        Add Task</button>
      </div>
      {/* // Add the duration of task*/}
      { showDuration && (
      <div className='add-duration m-2 flex-col gap-2'>
        <input className='border-solid border-amber-500 border-2 p-1' 
          placeholder='Enter the duration of the task' 
          value={val.duration}
          onChange={(e)=>setVal(val =>({...val, duration: e.target.value}))}/>
        <button className='p-1 border-solid border-amber-300 border-2' 
          onClick={()=>addTask()}>Add Task</button>
      </div>
      )}
      {/* //Display all todo tasks */}
      <h3>All Todo tasks now: </h3>
      <ul>
        {
        tasks.map((val)=>
        <TaskDisplay key={val.id} {...val} />
      )
      }    
      </ul>
    </div>
  )
}

export default App
