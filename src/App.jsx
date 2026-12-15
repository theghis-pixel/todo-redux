import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  return (
    <div className="app">
      <h1 className="app-title">✅ Ma To-Do List</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;
