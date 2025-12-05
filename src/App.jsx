
import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  addTodo,
  deleteTodo,
  toggleComplete,
  editTodo,
  setFilter,
} from './features/todoSlice';


const formatDate = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleString('uz-UZ', {
    hour: '2-digit',
    minute: '2-digit',
    day: 'numeric',
    month: 'short',
  });
};

function App() {
  const [text, setText] = useState('');
  const todos = useSelector((state) => state.todos.items);
  const filter = useSelector((state) => state.todos.filter);
  const dispatch = useDispatch();

  const handleAdd = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch(addTodo(text));
    setText('');
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.isCompleted;
    if (filter === 'completed') return todo.isCompleted;
    return true;
  });


  const getFilterBtnClass = (btnType) => {
    const base = "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200";
    return filter === btnType
      ? `${base} bg-blue-600 text-white shadow-md`
      : `${base} bg-gray-200 text-gray-600 hover:bg-gray-300`;
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-xl overflow-hidden">
        

        <div className="bg-blue-600 p-6">
          <h1 className="text-2xl font-bold text-white text-center">Todo List </h1>
        </div>

        <div className="p-6">

          <form onSubmit={handleAdd} className="flex gap-2 mb-6">
            <input
              type="text"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Yangi vazifa..."
            />
            <button 
              type="submit" 
              className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 active:scale-95 transition"
            >
              Qo'shish
            </button>
          </form>


          <div className="flex justify-center gap-2 mb-6">
            <button className={getFilterBtnClass('all')} onClick={() => dispatch(setFilter('all'))}>
              Barchasi
            </button>
            <button className={getFilterBtnClass('active')} onClick={() => dispatch(setFilter('active'))}>
              Faol
            </button>
            <button className={getFilterBtnClass('completed')} onClick={() => dispatch(setFilter('completed'))}>
              Bajarilgan
            </button>
          </div>


          <div className="space-y-3">
            {filteredTodos.length === 0 ? (
              <p className="text-center text-gray-400 py-4">Vazifalar mavjud emas</p>
            ) : (
              filteredTodos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (editText.trim()) {
      dispatch(editTodo({ id: todo.id, newText: editText }));
      setIsEditing(false);
    }
  };

  return (
    <div className={`
      flex items-center justify-between p-3 rounded-lg border transition-all duration-200
      ${todo.isCompleted ? 'bg-gray-50 border-gray-200' : 'bg-white border-gray-200 shadow-sm hover:shadow-md'}
    `}>
      <div className="flex items-center gap-3 flex-1 min-w-0">

        <input
          type="checkbox"
          checked={todo.isCompleted}
          onChange={() => dispatch(toggleComplete(todo.id))}
          className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
        />
        
        <div className="flex flex-col flex-1 min-w-0">
          {isEditing ? (
            <input
              type="text"
              className="w-full px-2 py-1 text-sm border border-blue-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              autoFocus
            />
          ) : (
            <span 
              onClick={() => dispatch(toggleComplete(todo.id))}
              className={`text-base truncate cursor-pointer select-none ${
                todo.isCompleted ? 'line-through text-gray-400' : 'text-gray-800 font-medium'
              }`}
            >
              {todo.text}
            </span>
          )}
          
          <span className="text-xs text-gray-400 mt-0.5">
            {isEditing ? 'Tahrirlanmoqda...' : formatDate(todo.updatedAt)}
          </span>
        </div>
      </div>


      <div className="flex items-center gap-2 ml-3">
        {isEditing ? (
          <button 
            onClick={handleSave} 
            className="p-1.5 text-green-600 hover:bg-green-100 rounded-full transition"
            title="Saqlash"
          >
           <i class="fas fa-save"></i>
          </button>
        ) : (
          <button 
            onClick={() => setIsEditing(true)} 
            className="p-1.5 text-yellow-500 hover:bg-yellow-100 rounded-full transition"
            title="Tahrirlash"
          >
          <i class="fa-solid fa-pen"></i>
          </button>
        )}
        
        <button 
          onClick={() => dispatch(deleteTodo(todo.id))} 
          className="p-1.5 text-red-500 hover:bg-red-100 rounded-full transition"
          title="O'chirish"
        >
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </div>
  );
};

export default App;