import React, { useEffect, useState } from "react";
import "./App.css";

function ToDoList() {
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("tasks");
        return savedTasks ? JSON.parse(savedTasks) : [];
    });

    const [newTask, setNewTask] = useState("");

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const handleEdit = (taskId, currentName) => {
        const newName = prompt("Edit task:", currentName);
        if (newName && newName.trim()) {
            const updatedTask = tasks.map((task) =>
                task.id === taskId ? { ...task, name: newName } : task
            );
            setTasks(updatedTask);
        }
    };

    const handleDelete = (taskId) => {
        const deletedTasks = tasks.filter((task) => task.id !== taskId);
        setTasks(deletedTasks);
    }

    const handleInputChange = (e) => {
        setNewTask(e.target.value);
    };

    const handleAddNewTask = () => {
        if (newTask.trim() === "") {
            return;
        }

        const newTaskInput = {
            id: Date.now(),
            name: newTask,
        };

        setTasks((prevTasks) => [...prevTasks, newTaskInput]);
        setNewTask("");
    };

    return (
        <div className="container">
            <div className="header">
                <h1>ToDo List</h1></div>

            <div className="content">
                <div className="input-section">
                    <input type="text"
                        placeholder="Add task"
                        className="task-input"
                        onChange={handleInputChange}
                        value={newTask}/>
                    <button className="add-btn"
                        type="button"
                        onClick={handleAddNewTask}>
                        Add task
                    </button>
                </div>

                <div className="tasks">
                    <ul>
                        {tasks.map((task) => (
                            <div className="task-item" key={task.id}>
                                <li>{task.name}
                                    <div className="tasks-btn">
                                        <button onClick={() => handleEdit(task.id, task.name)}>
                                            📝</button>
                                        <button onClick={() => handleDelete(task.id)}>
                                            🗑️</button>
                                    </div>
                                </li>
                            </div>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default ToDoList;