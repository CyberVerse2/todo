export type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export type Action =
  | { type: 'add_todo'; payload: string }
  | { type: 'toggle_todo'; payload: number }
  | { type: 'remove_todo'; payload: number };
