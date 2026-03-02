  import { useState } from 'react'
  import './App.css'
  const TaskItem = ({ data, onToggle }) => {
    return (
      <div className="flex items-center gap-2">
        <input type="checkbox" checked={data.isCompleted} onChange={() => onToggle(data.id)} />
        <span className={data.isCompleted ? "line-through text-gray-400" : ""}>{data.text}</span>
      </div>
    );
  }
  function App() {
    const [getParseData,setGetParseData] = useState(()=>{
      const getData = localStorage.getItem("task_lst")
      return getData ? JSON.parse(getData): [{text:"Sleep",isCompleted:false,id: Date.now()}]
    })
    const toggleSate = (data_id)=>{
      setGetParseData(prevData => 
      {
        const updatedData= prevData.map(
          val=> val.id === data_id ?
          ({...val, isCompleted: !val.isCompleted}):val
        )
        localStorage.setItem("task_lst",JSON.stringify(updatedData))
        return updatedData
      }
      )
    }
    return (
      <div>
      <h1>Tasks:</h1>
      <ul>
      {
      getParseData.map(val=> <TaskItem key={val.id} data={val} onToggle={toggleSate}/>)
      }
      </ul>
      </div>
    )
  };

  export default App
