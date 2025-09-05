export type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export type Action =
  | { type: 'add_todo'; payload: { text: string } }
  | { type: 'toggle_todo'; payload: { id: number } }
  | { type: 'remove_todo'; payload: { id: number } }
  | { type: 'clear_completed' };
