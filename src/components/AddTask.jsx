import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/tasksSlice";

function AddTask() {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) return;
    dispatch(addTask(description.trim()));
    setDescription("");
  };

  return (
    <form className="panel d-flex gap-2" onSubmit={handleSubmit}>
      <input
        className="form-control"
        placeholder="Nouvelle tâche..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit" className="btn btn-success fw-bold">
        Ajouter
      </button>
    </form>
  );
}

export default AddTask;
