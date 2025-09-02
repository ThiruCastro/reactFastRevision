import React from 'react';

const Content = ({ items, setItems,search}) => {
  const handleCheck = (id) => {
    const listItems = items.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    setItems(listItems);
  };

  const handleDelete = (id) => {
    const listItems = items.filter((item) => item.id !== id);
    setItems(listItems);
  };

  // Filter items based on the search input
  const filterItems=items.filter((item)=>item.name.toLowerCase().includes(search.toLowerCase()))



  return (
    <div className="bg-blue-300 p-4 rounded-xl shadow-md w-3/4 mx-auto">
      {filterItems.length ? (
        <ul className="space-y-3">
          {filterItems.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between bg-white rounded-lg shadow-sm p-3 hover:shadow-md transition"
            >
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={item.checked}
                  className="w-5 h-5 accent-blue-500 cursor-pointer"
                  onChange={() => handleCheck(item.id)}
                />
                <label
                  className={`font-medium ${item.checked ? 'line-through' : ''}`}
                >
                  {item.name}
                </label>
              </div>
              <button
                onClick={() => handleDelete(item.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg shadow transition"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-blue-900 font-bold">
          No items match your search!
        </p>
      )}
    </div>
  );
};

export default Content;
