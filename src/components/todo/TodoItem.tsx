"use client";
import { useState } from "react";
import { useAppDispatch } from "../../lib/hooks";
import {
  toggleTodoAsync,
  removeTodoAsync,
  editTodoAsync,
  Todo,
} from "../../lib/features/todo/todoSlice";

interface TodoItemProps {
  todo: Todo;
}

export default function TodoItem({ todo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const dispatch = useAppDispatch();

  const handleUpdate = () => {
    if (editText.trim()) {
      dispatch(editTodoAsync({ id: todo.id, text: editText }));
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  return (
    <div className="flex items-center justify-between p-4 mb-2 bg-white border rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3 flex-1">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => dispatch(toggleTodoAsync(todo))}
          className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />

        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="flex-1 px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900"
            autoFocus
          />
        ) : (
          <span
            className={`text-lg ${
              todo.completed ? "line-through text-gray-400" : "text-gray-900"
            }`}
          >
            {todo.text}
          </span>
        )}
      </div>
      <div className="flex gap-2 ml-4">
        {isEditing ? (
          <>
            <button
              onClick={handleUpdate}
              className="px-3 py-1 text-sm font-medium text-green-600 hover:bg-green-50 rounded transition-colors"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-3 py-1 text-sm font-medium text-gray-600 hover:bg-gray-50 rounded transition-colors"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => dispatch(removeTodoAsync(todo.id))}
              className="px-3 py-1 text-sm font-medium text-red-600 hover:bg-red-50 rounded transition-colors"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}
