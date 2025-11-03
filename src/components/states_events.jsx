import React from "react";

export default function Events() {
    function handleClick(event){
        console.log(event)
    }
    function handleChange(event) {
        console.log(event.target.value)

    }
    function handleSubmit(event) {
        event.preventDefault()
        console.log("form submit")

    }
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md"> 
        <h1 className="text-2xl font-bold text-center text-gray-800" onClick={handleClick}>
          Reactvents
        </h1>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Message
            </label>
            <input type="text" placeholder="Type something" onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"/>
          </div>
<div>
    <label htmlFor="option" className="block text-sm font-medium text-gray-700 mb-1">Choose an option</label>
 <select
 onChange={handleChange}
 id="option" className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option value="1">One</option>
            <option value="2">Two</option>
            <option value="3">Three</option>
          </select>
</div>
         
          <button type="submit" className="w-full py-2 px-4 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition">subimt that form

          </button>
        </form>
      </div>
    </div>
  );
}
