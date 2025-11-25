import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeTodo } from "../Feature/todo/TodoSlice";

const Todo = () => {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  return (
    <div className="max-w-md mx-auto mt-6 p-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Your Todos
      </h1>

      <ul className="space-y-3">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex justify-between items-center bg-white shadow-md rounded-lg px-4 py-3 border border-gray-200"
          >
            <span className="text-gray-700 font-medium">{todo.text}</span>

            <button
              onClick={() => dispatch(removeTodo(todo.id))}
              className="text-red-600 font-bold bg-red-100 hover:bg-red-200
                         px-3 py-1 rounded-md transition-all duration-200"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
