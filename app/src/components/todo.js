// Todo.jsx
import React from "react";

function Todo({
  todos,
  loading,
  newTodo,
  setNewTodo,
  handleAddTodo,
  markCompleted,
}) {
  const styles = {
    container: {
      fontFamily: "Arial, sans-serif",
      background: "linear-gradient(135deg, #f0f4f8, #d9e4f5)",
      minHeight: "100vh",
      padding: "40px 20px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "40px",
    },
    card: {
      background: "#ffffff",
      boxShadow: "0 12px 24px rgba(0,0,0,0.15)",
      borderRadius: "16px",
      padding: "30px",
      width: "100%",
      maxWidth: "600px",
      textAlign: "center",
    },
    title: {
      color: "#0077B6",
      marginBottom: "20px",
    },
    todoList: {
      listStyle: "none",
      padding: 0,
      margin: 0,
    },
    todoItem: (completed) => ({
      background: completed ? "#d3f8d3" : "#fef9ef",
      marginBottom: "12px",
      padding: "12px 20px",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      transition: "transform 0.2s",
    }),
    statusText: (completed) => ({
      fontSize: "0.9rem",
      color: completed ? "green" : "#777",
    }),
    button: (bg) => ({
      padding: "6px 10px",
      borderRadius: "8px",
      border: "none",
      background: bg,
      color: "#fff",
      fontSize: "0.8rem",
      cursor: "pointer",
      transition: "background 0.3s",
    }),
    form: {
      display: "flex",
      gap: "12px",
      flexWrap: "wrap",
    },
    input: {
      flex: "1 1 300px",
      padding: "12px",
      borderRadius: "12px",
      border: "1px solid #ccc",
      fontSize: "1rem",
    },
    submitButton: {
      padding: "12px 20px",
      borderRadius: "12px",
      border: "none",
      background: "#0077B6",
      color: "#fff",
      fontWeight: "bold",
      cursor: "pointer",
      transition: "background 0.3s",
    },
  };

  return (
    <div style={styles.container}>
      {/* TODO List items*/}
      <div style={styles.card}>
        <h1 style={styles.title}>Your Todos</h1>
        {loading ? (
          <p style={{ fontSize: "1.2rem", color: "#555" }}>Loading todos...</p>
        ) : todos.length === 0 ? (
          <p style={{ fontSize: "1.1rem", color: "#555" }}>
            No todos yet! Add one below.
          </p>
        ) : (
          <ul style={styles.todoList}>
            {todos.map((todo) => (
              <li
                key={todo._id}
                style={styles.todoItem(todo.completed)}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "scale(1.02)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                <span style={{ fontWeight: "500", color: "#333" }}>
                  {todo.title}
                </span>
                <div
                  style={{ display: "flex", gap: "10px", alignItems: "center" }}
                >
                  <span style={styles.statusText(todo.completed)}>
                    {todo.completed ? "Completed" : "Pending"}
                  </span>
                  {!todo.completed && (
                    <button
                      onClick={() => {
                        markCompleted(todo.id);
                        console.log("Clicked todo id:", todo.id);
                      }}
                      style={styles.button("#28a745")}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background = "#1e7e34")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = "#28a745")
                      }
                    >
                      Mark Completed
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Create Todo boxes */}
      <div style={styles.card}>
        <h1 style={styles.title}>Create a ToDo</h1>
        <form onSubmit={handleAddTodo} style={styles.form}>
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Enter new todo"
            style={styles.input}
          />
          <button
            type="submit"
            style={styles.submitButton}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#005f87")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#0077B6")}
          >
            Add
          </button>
        </form>
      </div>
    </div>
  );
}

export default Todo;
