import { useState } from "react";
import { useDispatch } from "react-redux";
import { editTask, deleteTask, toggleTask } from "../redux/tasksSlice";

function Task({ task }) {
  const { id, description, isDone } = task;
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newDescription, setNewDescription] = useState(description);

  const handleSave = () => {
    if (!newDescription.trim()) return;
    dispatch(editTask({ id, description: newDescription.trim() }));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setNewDescription(description);
    setIsEditing(false);
  };

  return (
    <div className="task">
      <input
        type="checkbox"
        className="form-check-input task-check"
        checked={isDone}
        onChange={() => dispatch(toggleTask(id))}
      />

      {isEditing ? (
        <>
          <input
            className="form-control"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
            autoFocus
          />
          <button className="btn btn-sm btn-success" onClick={handleSave}>
            Enregistrer
          </button>
          <button className="btn btn-sm btn-outline-light" onClick={handleCancel}>
            Annuler
          </button>
        </>
      ) : (
        <>
          <span className={`task-text ${isDone ? "done" : ""}`}>{description}</span>
          <button className="btn btn-sm btn-warning" onClick={() => setIsEditing(true)}>
            Modifier
          </button>
          <button className="btn btn-sm btn-danger" onClick={() => dispatch(deleteTask(id))}>
            Supprimer
          </button>
        </>
      )}
    </div>
  );
}

export default Task;
