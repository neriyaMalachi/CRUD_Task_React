import React, { useState } from "react";
import GetAllTask from "./components/GetAllTask";
import AddTask from "./components/AddTask";
import EditTask from "./components/EditTask";
import DeleteTask from "./components/DeleteTask";

function App() {
  const [Tasks, setTasks] = useState([]);
  const [task, setTask] = useState({
    id: 0,
    title: "",
    isDone: false,
  });

  
  return (
    <div>
      <GetAllTask setTasks={setTasks} Tasks={Tasks} />
      <AddTask setTask={setTask} task={task} />
      <EditTask setTask={setTask} task={task} />
      <DeleteTask setTask={setTask} task={task} />
    </div>
  );
}

export default App;
