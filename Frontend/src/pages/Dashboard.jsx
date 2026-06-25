// import { Link } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { toast } from "react-toastify";

// export default function Dashboard() {

//    useEffect(() => {
//       getTodo();

//     }, []);
  
//  const [todos, setTodos] = useState([]);

// const getTodo = async () => {
//   try {
//     const res = await axios.get(
//       "http://localhost:5000/api/listtodo"
//     );

//     setTodos(res.data);
//     console.log(res.data);
//   } catch (error) {
//     console.log(error);
//   }
// };
  
// const handleDelete = async (id) => {
//   try {
//     await axios.delete(
//       `http://localhost:5000/api/${id}`
//     );

//     // Refresh list after delete
//     getTodo();

//   toast.success("Todo Deleted Successfully");
//   } catch (error) {
//     console.log(error);
//     toast.error("Delete Failed");
//   }
// };

   
  
//   return (
//     <div className="min-h-screen bg-slate-100">
//       <nav className="bg-indigo-600 text-white p-4 flex justify-between">
//         <h1 className="text-2xl font-bold">Todo Dashboard</h1>

//         <Link
//           to="/add"
//           className="bg-white text-indigo-600 px-4 py-2 rounded"
//         >
//           Add Todo
//         </Link>
//       </nav>

//       <div className="grid grid-cols-3 gap-4 p-6">
//         <div className="bg-white p-6 rounded-xl shadow">
//           <h2>Total Tasks</h2>
//           <p className="text-3xl font-bold">10</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow">
//           <h2>Completed</h2>
//           <p className="text-3xl font-bold text-green-600">6</p>
//         </div>

//         <div className="bg-white p-6 rounded-xl shadow">
//           <h2>Pending</h2>
//           <p className="text-3xl font-bold text-red-600">4</p>
//         </div>
//       </div>

//       <div className="p-6">
//         {todos.map((todo) => (

//           <div
//             key={todo.id}
//             className="bg-white p-4 rounded-xl shadow mb-4 flex justify-between"
//           >
//             <div>
//               <h3 className="font-bold">{todo.task}</h3>
//               <p>{todo.status}</p>
//             </div>

//             <div className="space-x-2">
//               <Link
//                 to={`/edit/${todo._id}`}
//                 className="bg-yellow-500 text-white px-4 py-2 rounded"
//               >
//                 Edit
//               </Link>

              

// <button
//   onClick={() => handleDelete(todo._id)}
//   className="bg-red-600 text-white px-4 py-2 rounded"
// >
//   Delete
// </button>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import { Link,useNavigate  } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function Dashboard() {
  const [todos, setTodos] = useState([]);
  const navigate = useNavigate();
  const [totalTasks, setTotalTasks] = useState(0);
  const [completedTasks, setCompletedTasks] =
    useState(0);
  const [pendingTasks, setPendingTasks] =
    useState(0);

  useEffect(() => {
    getTodo();
    getStatus();
  }, []);

  const getTodo = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/listtodo"
      );

      setTodos(res.data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch todos");
    }
  };

  const getStatus = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/status"
      );

      setTotalTasks(res.data.totalTasks);
      setCompletedTasks(
        res.data.completedTasks
      );
      setPendingTasks(res.data.pendingTasks);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(
         `http://localhost:5000/api/${id}`
      );

      toast.success("Todo Deleted Successfully");

      getTodo();
      getStatus(); // refresh counts
    } catch (error) {
      console.log(error);
      toast.error("Delete Failed");
    }
  };

   const handleLogout = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/auth/logout"
      );

       localStorage.removeItem("token");
    localStorage.removeItem("user");

      toast.success("Logout Successfully");

      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error("Logout Failed");
    }
  };


  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-indigo-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          Todo Dashboard
        </h1>

        <Link
          to="/add"
          className="bg-white text-indigo-600 px-4 py-2 rounded"
        >
          Add Todo
        </Link>

         <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-2 py-2 rounded"
          >
            Logout
          </button>
      </nav>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Total Tasks</h2>
          <p className="text-3xl font-bold">
            {totalTasks}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Completed</h2>
          <p className="text-3xl font-bold text-green-600">
            {completedTasks}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2>Pending</h2>
          <p className="text-3xl font-bold text-red-600">
            {pendingTasks}
          </p>
        </div>
      </div>

      {/* Todo List */}
      <div className="p-6">
        {todos.length === 0 ? (
          <div className="bg-white p-6 rounded-xl shadow text-center">
            No Todos Found
          </div>
        ) : (
          todos.map((todo) => (
            <div
              key={todo._id}
              className="bg-white p-4 rounded-xl shadow mb-4 flex justify-between items-center"
            >
              <div>
                <h3 className="font-bold text-lg">
                  {todo.task}
                </h3>

                <p className="text-gray-600">
                  {todo.description}
                </p>

                
               

                <span
                  className={`inline-block mt-2 px-3 py-1 rounded text-white text-sm ${
                    todo.status === "Completed"
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
                >
                  {todo.status}
                </span>
              </div>

              <div className="flex gap-2">
                <Link
                  to={`/edit/${todo._id}`}
                  className="bg-yellow-500 text-white px-4 py-2 rounded"
                >
                  Edit
                </Link>

                 

                <button
                  onClick={() =>
                    handleDelete(todo._id)
                  }
                  className="bg-red-600 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}