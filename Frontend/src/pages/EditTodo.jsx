import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

export default function EditTodo() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    getTodo();
  }, []);

  const getTodo = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/listtodo/${id}`
      );

      setTask(res.data.task);
      setDescription(res.data.description);
    } catch (error) {
      toast.error("Failed to load todo");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!task || !description) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      await axios.put(
        `http://localhost:5000/api/updatetodo/${id}`,
        {
          task,
          description,
         
        }
      );

      toast.success("Todo Updated Successfully");
      navigate("/dashboard");
    } catch (error) {
      toast.error("Update Failed");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg">
        <h1 className="text-2xl font-bold mb-4">
          Edit Todo
        </h1>

        <form onSubmit={handleUpdate}>
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Task"
            className="w-full border p-3 rounded-lg mb-4"
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="w-full border p-3 rounded-lg mb-4"
          />

          <button
            type="submit"
            className="w-full bg-green-600 text-white p-3 rounded-lg"
          >
            Update Todo
          </button>
        </form>
      </div>
    </div>
  );
}