import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export default function AddTodo() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState("");
  const [description, setDescription] =
    useState("");
  const [status, setStatus] =
    useState("Pending");

  useEffect(() => {
    if (id) {
      getTodoById();
    }
  }, [id]);

  const getTodoById = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/listtodo/${id}`
      );

      setTitle(res.data.title);
      setDescription(
        res.data.description
      );
      setStatus(
        res.data.status || "Pending"
      );
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch todo");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!task  || !description) {
      toast.error(
        "Please fill all fields"
      );
      return;
    }

    try {
      if (id) {
        // UPDATE TODO
        await axios.put(
          `http://localhost:5000/api/updatetodo/${id}`,
          {
            task,
            description,
            status,
          }
        );

        toast.success(
          "Todo Updated Successfully"
        );
      } else {
        // ADD TODO
        await axios.post(
          "http://localhost:5000/api",
          {
            task,
            description,
            status,
          }
        );

        toast.success(
          "Todo Added Successfully"
        );
      }

      setTitle("");
      setDescription("");
      setStatus("Pending");

      navigate("/dashboard");
    } catch (error) {
      console.log(error);

     
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg">
        <h1 className="text-2xl font-bold mb-4">
          {id
            ? "Edit Todo"
            : "Add Todo"}
        </h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Task Title"
            value={task}
            onChange={(e) =>
              setTask(e.target.value)
            }
            className="w-full border p-3 rounded-lg mb-4"
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }
            className="w-full border p-3 rounded-lg mb-4"
            rows="4"
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value
              )
            }
            className="w-full border p-3 rounded-lg mb-4"
          >
            <option value="Pending">
              Pending
            </option>

            <option value="Completed">
              Completed
            </option>
          </select>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white p-3 rounded-lg"
          >
            {id
              ? "Update Todo"
              : "Save Todo"}
          </button>
        </form>
      </div>
    </div>
  );
}