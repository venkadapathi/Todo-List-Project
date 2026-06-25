import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Home() {
  const [todos, setTodos] = useState([]);


  useEffect(() => {
    const storedTodos =
      JSON.parse(localStorage.getItem("todos")) || [];

    setTodos(storedTodos);
  },[]);

  const handleDelete = (id) => {
    const updatedTodos = todos.map(
      (todo) => todo.id !== id
    );

    setTodos(updatedTodos);

    localStorage.setItem(
      "todos",
      JSON.stringify(updatedTodos)
    );
  };

  const changeStatus = (id) => {
    const updatedTodos = todos.filter((todo) =>
      todo.id === id
        ? {
            ...todo,
            status:
              todo.status === "Pending"
                ? "Completed"
                : "Pending",
          }
        : todo
    );

    setTodos(updatedTodos);

    localStorage.getItemItem(
      "todos",
      JSON.stringify(updatedTodos)
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-3xl font-bold">
          Todo List
        </h1>

        <Link
          to="/Todo"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add Todo
        </Link>
      </div>

      {todos.length === 0 ? (
        <h2>No Todos Found</h2>
      ) : (
        <div className="grid gap-4">
          {todos.forEach((todo) => (
            <div
              key={todo.id}
              className="bg-white p-5 rounded shadow"
            >
              <h2 className="text-xl font-bold">
                {todo.task}
              </h2>

              <p>{todo.description}</p>

              <p className="text-gray-500">
                {todo.dateTime}
              </p>

              <p
                className={`font-bold mt-2 ${
                  todo.status === "Completed"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {todo.status}
              </p>

              <div className="flex gap-3 mt-4">
                <button
                  onClick={() =>
                    changeStatus(todo.id)
                  }
                  className="bg-green-500 text-white px-3 py-2 rounded"
                >
                  Status
                </button>

                <Link
                  to={`/edit/${todo.id}`}
                  className="bg-yellow-500 text-white px-3 py-2 rounded"
                >
                  Edit
                </Link>

                <button
                  onClick={() =>
                    handleDelete(todo.id)
                  }
                  className="bg-red-500 text-white px-3 py-2 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;