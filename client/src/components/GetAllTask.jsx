import React from 'react'

function GetAllTask({setTasks , Tasks}) {
    
  async function getAllTask() {
    const res = await fetch("http://localhost:8080/getalltask");
    const data = await res.json();
    setTasks(data.data);
  }
  return (
     <section>
        <h1>Get Task</h1>
        <button onClick={getAllTask}>Get All Task</button>
        <div className="">
          {Tasks.map((item) => (
            <div key={item.id} style={{ border: "1px solid" }}>
              <h2>{item.title}</h2>
              <p>{item.id}</p>
              <div>{item.isDone ? <p>true</p> : <p>false</p>}</div>
            </div>
          ))}
        </div>
      </section>
  )
}

export default GetAllTask