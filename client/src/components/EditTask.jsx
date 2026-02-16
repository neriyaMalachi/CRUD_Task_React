import React from "react";

function EditTask({ setTask, task }) {
  async function editTask() {
    console.log(task);

    const res = await fetch(`http://localhost:8080/edittask/${task.id}`, {
      method: "put",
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
      <h1>edit Task</h1>
      <button onClick={editTask}>Edit Task</button>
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
          onChange={(e) => {
            setTask({ ...task, isDone: e.target.value });
          }}
        />
      </div>
    </section>
  );
}

export default EditTask;
