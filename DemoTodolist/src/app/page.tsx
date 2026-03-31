"use client";

import React, { useState, useEffect } from "react";
import { Todo } from "@/types/todo";
import TodoInput from "@/components/TodoInput";
import TodoList from "@/components/TodoList";
import FilterButtons, { FilterType } from "@/components/FilterButtons";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>("ALL");
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem("demo-todolist-next");
    if (saved) {
      try {
        setTodos(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse todos from local storage", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("demo-todolist-next", JSON.stringify(todos));
    }
  }, [todos, isLoaded]);

  const handleAddTodo = (text: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const handleToggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "ACTIVE") return !todo.completed;
    if (filter === "COMPLETED") return todo.completed;
    return true;
  });

  const activeCount = todos.filter((t) => !t.completed).length;

  // Don't render until loaded to avoid hydration mismatch
  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-brand-blue border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-500">Loading your tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-start bg-gradient-to-br from-[#eff6ff] to-[#f8fafc]">
      <div className="w-full max-w-2xl">
        <header className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-4 drop-shadow-sm">
            Task Master
          </h1>
          <p className="text-gray-500 text-lg">Organize your work and life.</p>
        </header>

        <section className="glass rounded-3xl p-6 md:p-8 sm:px-10 mb-8 border border-white/40 relative overflow-hidden">
          {/* Decorative background blur */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 rounded-full bg-blue-400/20 blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-32 h-32 rounded-full bg-indigo-400/20 blur-3xl pointer-events-none"></div>

          <div className="relative z-10">
            <TodoInput onAdd={handleAddTodo} />
            <TodoList
              todos={filteredTodos}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
            />
            {todos.length > 0 && (
              <FilterButtons
                currentFilter={filter}
                onFilterChange={setFilter}
                itemsLeft={activeCount}
              />
            )}
          </div>
        </section>

        <footer className="text-center text-sm text-gray-400">
          <p>Task Master &copy; {new Date().getFullYear()}</p>
        </footer>
      </div>
    </main>
  );
}
