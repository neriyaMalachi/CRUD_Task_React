import express from "express";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());
let data = [
  {
    id: 1,
    title:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, reiciendis.",
    isDone: true,
  },
  {
    id: 2,
    title:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, reiciendis.",
    isDone: false,
  },
  {
    id: 3,
    title:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, reiciendis.",
    isDone: false,
  },
  {
    id: 4,
    title:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, reiciendis.",
    isDone: false,
  },
  {
    id: 5,
    title:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, reiciendis.",
    isDone: false,
  },
  {
    id: 6,
    title:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, reiciendis.",
    isDone: false,
  },
];

app.get("/", (req, res) => {
  res.json({ message: "hello hermon" });
});
app.get("/getalltask", (req, res) => {
  res.json({ data: data });
});
app.post("/addtask", (req, res) => {
  const { id, title, isDone } = req.body;
  data.push({ id, title, isDone });
  res.json({ data: data });
});

app.put("/edittask/:id", (req, res) => {
  const { id } = req.params;
  const { title, isDone } = req.body;
  const editTask = data.find((e) => e.id == id);
  editTask.isDone = isDone;
  editTask.title = title;
  res.json({ data: editTask });
});
app.delete("/deletetask/:id", (req, res) => {
  const { id } = req.params;
  const newTasks = data.filter((e) => e.id != id);
  data = newTasks
  res.json({ data: data });
});



app.listen(8080, () => {
  console.log("server run...");
});
