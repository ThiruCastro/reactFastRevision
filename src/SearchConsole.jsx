import React from 'react'

const SearchConsole = ({search,setSearch}) => {
  return (
  <form className=" p-4 rounded-xl shadow-md  mx-auto" onSubmit={(e) => e.preventDefault()}>
    <span className="text-gray-700 font-medium">Search</span>
    <input 
        type="text" 
        placeholder="Enter the task"
        className="flex-grow px-4 py-2  border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
    />
  </form>
  )
}

export default SearchConsole
