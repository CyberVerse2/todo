import type { Action, Todo } from './types';

export default function todoReducer(state: Todo[], action: Action) {
  switch (action.type) {
    case 'add_todo':
      return [...state, { id: Date.now(), text: action.payload, completed: false }];
    case 'toggle_todo':
      return state.map((todo) =>
        todo.id === action.payload
          ?  {...todo, completed: !todo.completed }
          : todo
      );
    case 'remove_todo':
      return state.filter((todo) => todo.id !== action.payload);
    default:
      return state;
  }
}
