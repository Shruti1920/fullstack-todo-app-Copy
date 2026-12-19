const TodoList = ({ todos }) => {
  return (
    <div>
      <h2>Todo List</h2>
      <div className="todo-list-container">
        {todos.length === 0
          ? "No todo found"
          : todos.map((todo) => (
              <>
              <div>
                <h3>{todo.title}</h3>
                <h3>{todo.priority}</h3>
                <h3>{todo.status}</h3>
                <h3>{todo.date}</h3>
                </div>
              </>
            ))}
      </div>
    </div>
  );
};
export default TodoList;
