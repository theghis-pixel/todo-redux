import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tasks: [
    { id: 1, description: "Finir le checkpoint Redux", isDone: false },
    { id: 2, description: "Pousser le projet sur GitHub", isDone: true },
  ],
  filter: "all", // "all" | "done" | "notDone"
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    // Ajouter une tâche
    addTask: (state, action) => {
      state.tasks.push({
        id: Date.now(),
        description: action.payload,
        isDone: false,
      });
    },
    // Modifier la description d'une tâche
    editTask: (state, action) => {
      const { id, description } = action.payload;
      const task = state.tasks.find((t) => t.id === id);
      if (task) task.description = description;
    },
    // Supprimer une tâche
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    },
    // Cocher / décocher (terminée ou non)
    toggleTask: (state, action) => {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },
    // Changer le filtre
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTask, editTask, deleteTask, toggleTask, setFilter } =
  tasksSlice.actions;
export default tasksSlice.reducer;
