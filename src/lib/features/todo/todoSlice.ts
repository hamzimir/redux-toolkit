import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Data ka structure
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

// 초기 state
const initialState = {
  todos: [] as Todo[],
  loading: false,
};

// 1. Data mangwane ke liye (GET)
export const fetchTodos = createAsyncThunk("todo/fetchTodos", async () => {
  const response = await axios.get("/api/todos");
  return response.data.data.map((t: any) => ({
    id: t.id,
    text: t.text,
    completed: t.is_completed,
  }));
});

// 2. Naya todo add karne ke liye (POST)
export const addTodoAsync = createAsyncThunk(
  "todo/addTodoAsync",
  async (text: string) => {
    const response = await axios.post("/api/todos", { text });
    const t = response.data.data;
    return { id: t.id, text: t.text, completed: t.is_completed };
  },
);

// 3. Status update karne ke liye (PATCH)
export const toggleTodoAsync = createAsyncThunk(
  "todo/toggleTodoAsync",
  async (todo: Todo) => {
    const response = await axios.patch(`/api/todos/${todo.id}`, {
      completed: !todo.completed,
    });
    const t = response.data.data;
    return { id: t.id, text: t.text, completed: t.is_completed };
  },
);

// 4. Delete karne ke liye (DELETE)
export const removeTodoAsync = createAsyncThunk(
  "todo/removeTodoAsync",
  async (id: string) => {
    await axios.delete(`/api/todos/${id}`);
    return id;
  },
);

// 5. Text edit karne ke liye (PATCH)
export const editTodoAsync = createAsyncThunk(
  "todo/editTodoAsync",
  async ({ id, text }: { id: string; text: string }) => {
    const response = await axios.patch(`/api/todos/${id}`, { text });
    const t = response.data.data;
    return { id: t.id, text: t.text, completed: t.is_completed };
  },
);

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.todos = action.payload;
        state.loading = false;
      })
      .addCase(addTodoAsync.fulfilled, (state, action) => {
        state.todos.unshift(action.payload);
      })
      .addCase(toggleTodoAsync.fulfilled, (state, action) => {
        const index = state.todos.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) state.todos[index] = action.payload;
      })
      .addCase(editTodoAsync.fulfilled, (state, action) => {
        const index = state.todos.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) state.todos[index] = action.payload;
      })
      .addCase(removeTodoAsync.fulfilled, (state, action) => {
        state.todos = state.todos.filter((t) => t.id !== action.payload);
      });
  },
});

export default todoSlice.reducer;
