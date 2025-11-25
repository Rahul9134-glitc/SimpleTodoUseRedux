import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../Feature/todo/TodoSlice";

const AddTodo = () => {
  const [Input, setInput] = useState("");
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();
    if (!Input.trim()) return;
    dispatch(addTodo(Input));
    setInput("");
  };

  return (
    <form
      onSubmit={addTodoHandler}
      className="flex items-center gap-3 bg-white shadow-md p-4 rounded-xl max-w-md mx-auto mt-10"
    >
      <input
        type="text"
        value={Input}
        placeholder="Enter Todo"
        onChange={(e) => setInput(e.target.value)}
        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg 
                   focus:outline-none focus:ring-2 focus:ring-blue-500 
                   text-gray-700"
      />

      <button
        type="submit"
        className="px-5 py-2 bg-blue-600 text-white rounded-lg 
                   hover:bg-blue-700 transition-all duration-200 
                   active:scale-95 shadow-md"
      >
        Add Todo
      </button>
    </form>
  );
};

export default AddTodo;
