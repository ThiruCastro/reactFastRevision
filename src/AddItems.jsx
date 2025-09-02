import React, { use } from 'react'
import { useState,useRef } from 'react'
const AddItems = ({addNewItem}) => {
   const [newItem,setNewItem]=useState("")

   const handleSubmit=(e)=>{
    e.preventDefault()
    addNewItem(newItem)
    console.log(newItem)
    setNewItem("")
   }

   const inputRef=useRef()

  return (
   <form className=" p-4 rounded-xl shadow-md  mx-auto" onSubmit={handleSubmit}>
  <span className="text-gray-700 font-medium">hello</span>
  <input 
    type="text" 
    ref={inputRef}
    placeholder="Enter the task"
    className="flex-grow px-4 py-2  border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
    value={newItem}
    onChange={(e)=>setNewItem(e.target.value)}
  />
  <button 
    type="submit"
    className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition shadow"
    disabled={!newItem.trim()}
    onClick={()=>{inputRef.current.focus()}}
  >
    +
  </button>
</form>
  )
}

export default AddItems