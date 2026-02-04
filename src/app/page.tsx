import TodoInput from "@/components/todo/TodoInput";
import TodoList from "@/components/todo/TodoList";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 text-center">
              Daily Tasks
            </h1>
            <p className="mt-2 text-center text-gray-600">
              Manage your todos with Redux Toolkit
            </p>
          </header>

          <TodoInput />
          <TodoList />

          <footer className="mt-8 pt-6 border-t border-gray-100">
            <div className="flex justify-between items-center text-sm text-gray-500">
              <p>Built with Next.js & Redux Toolkit</p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
