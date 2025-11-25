import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  function addTask() {
    const input = document.getElementById("task");
    const newTask = input.value.trim();
    let taskIndex = -1;
    if (!newTask) return;
    setTasks((prev) => [...prev, { text: newTask, done: false }]);
    input.value = "";
    taskIndex += 1;

    console.log(taskIndex);
  }

  function toggleTask(index) { 
    setTasks((prev) =>
      prev.map((task, i) =>
        i === index ? { ...task, done: !task.done } : task
      )
    ); 
  }

  function deleteTask(index) {
    setTasks((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-neutral-50 px-8 py-6 text-neutral-800 rounded-2xl shadow-2xl">
        <p className="text-3xl font-semibold mb-5 flex items-center">
          <ion-icon name="list-box" className="flex items-center mr-1"></ion-icon>
          To-do List 
        </p>
        <div className="input flex w-full bg-neutral-200 px-3 py-3 rounded-xl text-lg mb-2">
          <input
            type="text"
            id="task"
            className="mx-2.5 focus:outline-none"
            placeholder="What is your task?"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTask();
              }
            }}
          />
          <button
            onClick={addTask}
            className="add text-neutral-50 text-xl bg-blue-500 p-3.5 rounded-lg flex items-center cursor-pointer"
          >
            <ion-icon name="add-circle"></ion-icon>
          </button>
        </div>

        {tasks.length > 0 && (
          <div className="tasks w-full bg-neutral-200 p-3 rounded-xl text-lg text-neutral-100 font-semibold ">
            <ul className="list space-y-3 max-h-[236px] overflow-y-scroll">
              {tasks.map((task, i) => (
                <div
                  key={i}
                  className="task bg-blue-500 px-3 py-2 rounded-md flex justify-between"
                >
                  <div className="taskInfo flex items-center">
                    <button
                      className="check flex items-center"
                      onClick={() => toggleTask(i)}
                    >
                      <ion-icon
                        name={
                          task.done ? "checkmark-circle" : "radio-button-off"
                        }
                        className="text-xl"
                      ></ion-icon>
                    </button>
                    <li
                      key={i}
                      className={`ml-2 truncate max-w-[200px] ${
                        task.done ? "line-through opacity-70" : ""
                      }`}
                      title={task.text}
                    >
                      {task.text}
                    </li>
                  </div>

                  <div className="taskControls flex items-center">
                    <button
                      className="flex items-center"
                      onClick={() => deleteTask(i)}
                    >
                      <ion-icon name="close"></ion-icon>
                    </button>
                  </div>
                </div>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
