import { useState, useReducer, useRef } from 'react';
import './App.css';
import type { Todo } from './types';
import todoReducer from './reducer';

const initialTodo: Todo[] = [];
function App() {
  const [todos, dispatch] = useReducer(todoReducer, initialTodo);
  const [text, setText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const addTodo = () => {
    const trimmed = text.trim();
    if (!trimmed) return; // ignore empty
    dispatch({ type: 'add_todo', payload: { text: trimmed } });
    setText('');
    inputRef.current.focus();
  };

  return (
    <div>
      <label htmlFor="newTodo">Add Task</label>
      <input
        type="text"
        name="newTodo"
        id="newTodo"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key == 'Enter' && addTodo()}
        placeholder="Add a task"
        ref={inputRef}
      />
      <button onClick={addTodo}>Add</button>
      <button onClick={() => dispatch({ type: 'clear_completed' })}>Clear Completed</button>
      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            onClick={() => dispatch({ type: 'toggle_todo', payload: { id: todo.id } })}
          >
            <span aria-checked={todo.completed} role="checkbox">
              {todo.text} {todo.completed ? ' (Completed)' : ''}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                dispatch({ type: 'remove_todo', payload: { id: todo.id } });
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
