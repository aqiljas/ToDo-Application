import ToggleTheme from "./components/ToggleTheme";
import { useState, useMemo, useEffect } from "react";
import { Sparkles, Plus, Check, Trash2, ClipboardList } from "lucide-react";

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const App = () => {
  const [input, setInput] = useState<string>("");

  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!input.trim()) return;

    setTodos((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: input.trim(),
        completed: false,
      },
    ]);

    setInput("");
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const activeCount = useMemo(
    () => todos.filter((todo) => !todo.completed).length,
    [todos],
  );

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      if (filter === "active") return !todo.completed;
      if (filter === "completed") return todo.completed;
      return true;
    });
  }, [todos, filter]);

  return (
    <section className="min-h-screen bg-gray-50 text-gray-900 dark:text-gray-50 dark:bg-gray-900 transition-colors flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 dark:bg-gray-800 dark:border-gray-700">
        <div className="container mx-auto flex items-center justify-between py-6">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 bg-purple-500 flex items-center justify-center text-white rounded-xl dark:bg-purple-600">
              <Sparkles />
            </span>

            <div>
              <h1 className="text-3xl font-semibold sm:text-4xl text-purple-600 dark:text-purple-400">
                My Tasks
              </h1>
              <p className="text-sm sm:text-base mt-1 text-gray-600 dark:text-gray-400">
                Stay organized, Stay productive
              </p>
            </div>
          </div>

          <ToggleTheme />
        </div>
      </header>

      {/* Main */}
      <main className="container mx-auto flex-1 py-10">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Input */}
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl flex items-center gap-2 p-2">
            <input
              type="text"
              value={input}
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What's on your mind?"
              className="flex-1 px-5 py-4 bg-transparent outline-none"
            />

            <button
              onClick={addTodo}
              disabled={!input.trim()}
              className="bg-purple-500 text-white p-4 rounded-xl hover:bg-purple-600 transition disabled:opacity-50"
            >
              <Plus />
            </button>
          </div>

          {/* Filters */}
          <div className="flex gap-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-2">
            {(["all", "active", "completed"] as const).map((btn) => (
              <button
                key={btn}
                onClick={() => setFilter(btn)}
                className={`flex-1 px-4 py-3 rounded-xl font-semibold capitalize transition ${
                  filter === btn
                    ? "bg-purple-500 text-white"
                    : "text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-400"
                }`}
              >
                {btn}
              </button>
            ))}
          </div>

          {/* Todo List */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 ">
            {filteredTodos.length === 0 ? (
              <div className="p-12 text-center">
                <ClipboardList size={50} className="mx-auto text-purple-500" />
                <p className="mt-4 text-gray-500">
                  {filter === "completed"
                    ? "Task not completed yet."
                    : filter === "active"
                      ? "All Caught Up!"
                      : "Start adding your tasks"}
                </p>
              </div>
            ) : (
              filteredTodos.map((todo) => (
                <div
                  key={todo.id}
                  className="flex items-center justify-between p-4"
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleTodo(todo.id)}
                      className={`w-6 h-6 rounded-full border flex items-center justify-center ${
                        todo.completed
                          ? "bg-purple-500 border-purple-500 text-white"
                          : "border-gray-400"
                      }`}
                    >
                      {todo.completed && <Check size={14} />}
                    </button>

                    <span className={todo.completed ? "text-gray-400" : ""}>
                      {todo.text}
                    </span>
                  </div>

                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {filteredTodos.length > 0 && (
            <div className="flex justify-between text-sm text-gray-500">
              <p>{activeCount} items left</p>

              {todos.some((todo) => todo.completed) && (
                <button
                  className="text-red-500 hover:text-red-600"
                  onClick={() =>
                    setTodos((prev) => prev.filter((todo) => !todo.completed))
                  }
                >
                  Clear completed
                </button>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-gray-600 dark:text-gray-500">
        © {new Date().getFullYear()} My ToDo List App. All rights reserved.
      </footer>
    </section>
  );
};

export default App;
