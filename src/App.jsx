import React, { useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import Content from './Content'
import AddItems from './AddItems'
import SearchConsole from './SearchConsole'

const App = () => {
  const [search,setSearch]=useState("")
  const [items, setItems] = useState([
    { id: 1, checked: true, name: "clurella" },
    { id: 2, checked: false, name: "taniya" },
    { id: 3, checked: true, name: "remble" }
  ])

  const addNewItem = (newItem) => {
    const id = items.length ? items[items.length - 1].id + 1 : 1
    const myItem = { id, checked: false, name: newItem }
    setItems([...items, myItem])  // correctly append to array
  }

  return (
    <div className='bg-blue-100 flex flex-col flex-grow justify-between min-h-screen w-[30%] mx-auto'>
      <Header />
      <SearchConsole search={search} setSearch={setSearch}/>
      <AddItems addNewItem={addNewItem} />
      <Content items={items} setItems={setItems} search={search} />
      <Footer />
    </div>
  )
}

export default App