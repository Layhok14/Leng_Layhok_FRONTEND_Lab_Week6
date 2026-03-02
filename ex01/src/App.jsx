import { useState } from 'react'
import './App.css'
const Avatar = ({config})=>{    
      return <div className='p-2 border'>{config.username}, {config.status}</div>
    }
const UserProfile = ({config})=> <Avatar config={config}/>
const Sidebar  = ({config})=> <UserProfile config={config}/>
const Dashboard = ({config})=><Sidebar config={config}/>
function App() {
  const [userConfig] = useState({ username: "DevMaster", status: "Online" });
  return (
    <Dashboard config={userConfig} />
  )
}
export default App
