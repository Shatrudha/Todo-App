import { useState } from "react";
import "./App.css"
function App(){
  const[task,setTask]=useState("")
  const[tasks,setTasks]=useState([])

  const Addval=()=>{
   if(task.trim()=="")return;
   setTasks([...tasks,task])
   setTask("")
  }

  const Delete=(index)=>{
    const fill=tasks.filter((_,i)=>i!==index);
    setTasks(fill);
  }
  return(
    <>
    <h1>Todo Task </h1>
    <input type="text" value={task} placeholder="Enter value" style={{backgroundColor:"black",color:"white",padding:13}} onChange={(e)=>setTask(e.target.value)} />
    <button onClick={Addval} style={{backgroundColor:"red",color:"white",marginLeft: "10px"}}>Add</button>
     <br />
    <ul style={{color:"black"}}>
      {tasks.map((item,i)=>(
        <li key={i}>{item}
        <button onClick={()=>Delete(i)} style={{backgroundColor:"red",color:"white",padding:5,marginLeft: "50px"}}>Delete</button>
        <br />
         <br />
        </li>
        
      ))}
    </ul>
    <p>Made by Shatrudhan kumar ❤️</p>
    </>
  )
}
export default App