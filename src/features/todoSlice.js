
import { createSlice, nanoid } from '@reduxjs/toolkit';


const loadFromLocalStorage = () => {
  try {
    const serialisedState = localStorage.getItem('todos');
    if (serialisedState === null) return [];
    return JSON.parse(serialisedState);
  } catch (e) {
    console.warn(e);
    return [];
  }
};

const todoSlice = createSlice({
  name: 'todos',
  initialState: {
    items: loadFromLocalStorage(),
    filter: 'all', 
  },
  reducers: {

    addTodo: (state, action) => {
      const newTodo = {
        id: nanoid(),
        text: action.payload,
        isCompleted: false,
        updatedAt: new Date().toISOString(), 
      };
      state.items.push(newTodo);
      localStorage.setItem('todos', JSON.stringify(state.items));
    },


    deleteTodo: (state, action) => {
      state.items = state.items.filter((todo) => todo.id !== action.payload);
      localStorage.setItem('todos', JSON.stringify(state.items));
    },


    toggleComplete: (state, action) => {
      const todo = state.items.find((todo) => todo.id === action.payload);
      if (todo) {
        todo.isCompleted = !todo.isCompleted;
        localStorage.setItem('todos', JSON.stringify(state.items));
      }
    },


    editTodo: (state, action) => {
      const { id, newText } = action.payload;
      const todo = state.items.find((todo) => todo.id === id);
      if (todo) {
        todo.text = newText;
        todo.updatedAt = new Date().toISOString();
        localStorage.setItem('todos', JSON.stringify(state.items));
      }
    },


    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

export const { addTodo, deleteTodo, toggleComplete, editTodo, setFilter } = todoSlice.actions;
export default todoSlice.reducer;