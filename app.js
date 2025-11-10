import React, { useEffect, useState } from "react";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  const API_URL = "http://127.0.0.1:5000/todos";

  const fetchTodos = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setTodos(data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  const addTodo = async () => {
    if (!task.trim()) return;
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task }),
    });
    setTask("");
    fetchTodos();
  };

  const toggleTodo = async (id, completed) => {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    });
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchTodos();
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-400 via-pink-500 to-red-400 flex flex-col items-center justify-start p-10">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg mt-10 animate-fade-in">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          ✨ My Fancy Todo List ✨
        </h2>
        <div className="flex justify-center mb-6">
          <input
            className="border-2 border-purple-400 focus:border-purple-600 rounded-l-xl p-3 w-3/4 focus:outline-none text-gray-700"
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Add a new task..."
          />
          <button
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-500 hover:to-purple-600 text-white px-5 py-3 rounded-r-xl font-semibold shadow-lg transition-all"
            onClick={addTodo}
          >
            Add
          </button>
        </div>

        <ul className="divide-y divide-gray-200">
          {todos.length === 0 ? (
            <p className="text-center text-gray-500 italic">No tasks yet. Add one!</p>
          ) : (
            todos.map((todo) => (
              <li
                key={todo.id}
                className="flex justify-between items-center py-3 px-2 hover:bg-purple-50 rounded-lg transition-all duration-200"
              >
                <span
                  className={
                    todo.completed
                      ? "line-through text-gray-400 text-lg font-medium"
                      : "text-gray-800 text-lg font-medium"
                  }
                >
                  {todo.task}
                </span>
                <div className="flex space-x-2">
                  <button
                    className="bg-green-400 hover:bg-green-500 text-white px-3 py-1 rounded-full shadow-md transition-all"
                    onClick={() => toggleTodo(todo.id, todo.completed)}
                  >
                    {todo.completed ? "Undo" : "Done"}
                  </button>
                  <button
                    className="bg-red-400 hover:bg-red-500 text-white px-3 py-1 rounded-full shadow-md transition-all"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
      <footer className="text-white mt-10 text-sm opacity-80">
        Made with ❤️ using React & Flask
      </footer>
    </div>
  );
}
