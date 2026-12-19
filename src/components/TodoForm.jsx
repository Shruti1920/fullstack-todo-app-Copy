import { useState } from "react";
const TodoForm = ({ addTodo }) => {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("");
  const [status, setStatus] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "") {
      setError("Please fill all the fields");
      return;
    }
    if (!priority || !status) {
      setError("Please fill all the fields");
      return;
    }
    //Clear previous errors
    setError("");

    //Create todo object
    const newTodo = {
      title: title.trim(),
      priority,
      status,
      date,
    };
    //Send data to parent
    addTodo(newTodo);

    //Clear form fields
    setTitle("");
    setPriority("");
    setStatus("");
    setDate("");
  };
  return (
    <>
      <div className="addTodo">Add Todos</div>
      <form className="todos-container" onSubmit={handleSubmit}>
        <input
          className="todos"
          type="text"
          placeholder="Enter todo"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select
          className="todos"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="" disabled hidden>
            Select priority
          </option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <select
          className="todos"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="" disabled hidden>
            Select Status
          </option>
          <option value="Completed">Completed</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
        </select>
        <input
          className="todos"
          type="date"
          placeholder="Date Added"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        {error && <p className="error-message">{error}</p>}
        <button className="button-cls" type="submit">
          Add
        </button>
      </form>
    </>
  );
};
export default TodoForm;
