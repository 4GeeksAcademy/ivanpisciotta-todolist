import React, { useState } from "react";

const Home = () => {
    const [tasks, setTasks] = useState([]);
    const [inputValue, setInputValue] = useState("");

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && inputValue.trim() !== "") {
            setTasks([...tasks, inputValue]);
            setInputValue("");
        }
    };

    const deleteTask = (index) => {
        let newTasks = tasks.filter((task, i) => i !== index);
        setTasks(newTasks);
    };

    return (
        <div className="container mt-5">
            <h1>TODO List</h1>
            <input
                type="text"
                placeholder="What needs to be done?"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                className="form-control mb-3"
            />
            <ul className="list-group">
                {tasks.length === 0 ? (
                    <li className="list-group-item text-muted">No hay tareas, añadir tareas</li>
                ) : (
                    tasks.map((task, index) => (
                        <li key={index} className="list-group-item d-flex justify-content-between align-items-center task-item">
                            {task}
                            <i 
                                className="fas fa-times delete-icon" 
                                onClick={() => deleteTask(index)}
                            ></i>
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
};

export default Home;