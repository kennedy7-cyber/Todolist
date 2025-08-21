
import React, { useState } from "react";
import Task from "./Task";
import { format } from "date-fns";

const Todolist = () => {
 
  
const [tasks,setTasks] =useState([])
const [taskInput,setTaskinput]=useState('')
const handleTaskInput=e=>setTaskinput(e.target.value)



const removeTask =index=>{ 
  const newTasks =tasks.filter((_,i)=> i!==index) 
  setTasks(newTasks)

}
const addTask = e =>{
  e.preventDefault()
  setTasks(tasks =>[...tasks,taskInput])
  setTaskinput('')
}
  return (
    <div className="w-2/5 flex flex-col mx-auto mt-40 mb-60 border-slate-600 border-2 rounded-lg shadow-md">
      {/* Header */}
      <div className="h-10 bg-slate-600 flex items-center justify-center">
        <p className="text-white font-semibold">{`My Todo List...${format(new Date(),'Pp' )}`}</p>
      </div>


      <div className="py-4 px-3">
        <ul className="space-y-2 mb-4">
          {tasks.map((task, index) => (
            <Task key={index} task={task} onClick={()=> removeTask(index)}
/>
          ))}
        </ul>


        <form onSubmit={addTask}>
          <input
            type="text"
            placeholder="Add a new task..."
            className="p-2 mr-2 flex-1 border-2 border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            value={taskInput}
            onChange={handleTaskInput}
          />
          <button
            type="submit"
            className="text-xl bg-green-600 p-2 px-4 rounded-full text-white hover:bg-green-700 transition"
          >
            +
          </button>
        </form>
      </div>
    </div>
  );
};

export default Todolist;
