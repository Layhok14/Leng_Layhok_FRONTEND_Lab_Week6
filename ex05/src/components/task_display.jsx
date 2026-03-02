const DisplayTask = ({time,task,id})=> {
    //Format Time
const formatTime = (min)=>{
    if (!min && min !==0) return "00:00"
    const hour = String(Math.floor(min/60)).padStart(2,"0")
    const minute = String(Math.floor(min%60)).padStart(2,"0")
    return `${hour}:${minute}`
    }
    return(
        <li key={id}>
            Task: {task}, Time: {formatTime(time)}
        </li>
    )   
}

export default DisplayTask;