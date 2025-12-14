import React, { useEffect, useState } from "react";
import Todo from "./components/todo";

function Main() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTodo, setNewTodo] = useState("");
  const [refreshTodos, setRefreshTodos] = useState(false);

  //Get All Todos
  useEffect(() => {
    fetch("http://localhost:8000/todos/")
      .then((res) => res.json())
      .then((data) => {
        setTodos(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [refreshTodos]);

  //Create new Todos
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    fetch("http://localhost:8000/todos/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTodo, completed: false }),
    })
      .then((res) => res.json())
      .then((createdTodo) => {
        // use backend id
        setTodos((prev) => [...prev, createdTodo]);
        setNewTodo("");
      })
      .then(() => setRefreshTodos((prev) => !prev))
      .catch(console.error);
  };

  //Mark Completed
  const markCompleted = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: true } : todo
    );
    setTodos(updatedTodos);

    fetch(`http://localhost:8000/todos/${id}/`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: true }),
    })
      // .then(() => setRefreshTodos((prev) => !prev))
      .catch(console.error);
  };

  return (
    <>
      <Todo
        todos={todos}
        loading={loading}
        newTodo={newTodo}
        setNewTodo={setNewTodo}
        handleAddTodo={handleAddTodo}
        markCompleted={markCompleted}
      />
    </>
  );
}

export default Main;
