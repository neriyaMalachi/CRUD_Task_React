import React from "react";

function DeleteTask({ setTask, task }) {
  async function DeleteTask() {
    const res = await fetch(`http://localhost:8080/deletetask/${task.id}`, {
      method: "delete",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const message = await res.json();
    console.log(message);
  }

  return (
    <section>
      <h1>delete Task</h1>
      <button onClick={DeleteTask}>delete Task</button>
      <div>
        <input
          type="text"
          placeholder="id"
          onChange={(e) => {
            setTask({ ...task, id: e.target.value });
          }}
        />
      </div>
    </section>
  );
}

export default DeleteTask;
