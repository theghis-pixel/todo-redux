import { useSelector, useDispatch } from "react-redux";
import { setFilter } from "../redux/tasksSlice";
import Task from "./Task";

const filters = [
  { value: "all", label: "Toutes" },
  { value: "done", label: "Terminées" },
  { value: "notDone", label: "Non terminées" },
];

function ListTask() {
  const tasks = useSelector((state) => state.tasks.tasks);
  const filter = useSelector((state) => state.tasks.filter);
  const dispatch = useDispatch();

  // Filtrer selon done / not done
  const filteredTasks = tasks.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;
    return true;
  });

  return (
    <div>
      <div className="d-flex gap-2 justify-content-center mb-3 flex-wrap">
        {filters.map((f) => (
          <button
            key={f.value}
            className={`btn ${filter === f.value ? "btn-light" : "btn-outline-light"}`}
            onClick={() => dispatch(setFilter(f.value))}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <p className="empty">Aucune tâche ici 🎉</p>
      ) : (
        filteredTasks.map((task) => <Task key={task.id} task={task} />)
      )}
    </div>
  );
}

export default ListTask;
