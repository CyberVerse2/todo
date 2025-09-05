import { useState, useReducer } from 'react';
import './App.css';
import type { Todo } from './types';
import todoReducer from './reducer';

function App() {
  const [count, setCount] = useState(0);
  const initialTodo: Todo[] = [];
  const [todos, dispatch] = useReducer(todoReducer, initialTodo);

  const addTodo = (text: string) => {
    dispatch({ type: 'add_todo', payload: text });
  };
  const toggleTodo = (id: number) => {
    dispatch({ type: 'toggle_todo', payload: id });
  };
  const removeTodo = (id: number) => {
    dispatch({ type: 'remove_todo', payload: id });
  };

  return (
    <div>
      <button onClick={() => addTodo('Learn useReducer')}>Add To-Do</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} onClick={() => toggleTodo(todo.id)}>
            {todo.text} {todo.completed ? '(Completed)' : ''}
            <button onClick={() => removeTodo(todo.id)}>delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
