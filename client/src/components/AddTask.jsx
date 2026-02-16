import React from "react";

function AddTask({ setTask, task }) {
  async function addTask() {
    const res = await fetch("http://localhost:8080/addtask", {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(task),
    });
    const message = await res.json();
    console.log(message);
  }
  return (
    <section>
      <h1>Add Task</h1>
      <button onClick={addTask}>add Task</button>
      <div>
        <input
          type="text"
          placeholder="title"
          onChange={(e) => {
            setTask({ ...task, title: e.target.value });
          }}
        />
        <input
          type="text"
          placeholder="id"
          onChange={(e) => {
            setTask({ ...task, id: e.target.value });
          }}
        />
        <input
          type="text"
          placeholder="isDone"
          value={false}
          onChange={(e) => {
            setTask({ ...task, isDone: e.target.value });
          }}
        />
      </div>
    </section>
  );
}

export default AddTask;
