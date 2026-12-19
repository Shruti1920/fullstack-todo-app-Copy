import TodoForm from "./components/TodoForm";
import "./App.css";
import { useState } from "react";
import TodoList from "./components/TodoList";

const App = () => {
  const [todos, setTodos] = useState([]);
  const addTodo = (newTodo) => {
    setTodos((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        ...newTodo,
      },
    ]);
  };
  return (
    <>
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} />
    </>
  );
};
export default App;
