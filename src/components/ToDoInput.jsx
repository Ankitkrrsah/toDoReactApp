import { useState } from "react";

export function ToDoInput(props){
    const {handleToDo} = props ; 
    const [input , setInput] = useState('') ; 
    return (
        <div className="input-container">
            <input
            value={input} 
            onChange={(e)=>setInput(e.target.value)}
             placeholder="Enter your task"/>
            <button onClick={()=>{
                if(input.trim().length>0){
                    handleToDo(input)
                    setInput('') ; 
                }
            }}>
                <i className="fa-solid fa-plus"></i>
            </button>
        </div>
    )
}