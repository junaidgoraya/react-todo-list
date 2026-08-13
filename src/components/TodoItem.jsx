import { useState } from 'react';

function TodoItem({ todo, toggleComplete, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (editText.trim() === '') {
      return;
    }
    editTodo(todo.id, editText);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <div className="edit-form">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="edit-input"
            aria-label="Edit task"
          />
          <button onClick={handleEdit} className="save-btn" aria-label="Save edit">
            Save
          </button>
          <button onClick={handleCancelEdit} className="cancel-btn" aria-label="Cancel edit">
            Cancel
          </button>
        </div>
      ) : (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleComplete(todo.id)}
            className="todo-checkbox"
            aria-label={`Mark ${todo.text} as ${todo.completed ? 'incomplete' : 'complete'}`}
          />
          <span className="todo-text">{todo.text}</span>
          <div className="todo-actions">
            <button
              onClick={() => setIsEditing(true)}
              className="edit-btn"
              aria-label="Edit task"
            >
              Edit
            </button>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="delete-btn"
              aria-label="Delete task"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TodoItem;
