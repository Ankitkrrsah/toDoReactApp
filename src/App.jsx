import { useEffect, useState } from "react";
import { Header } from "./components/Header.jsx";
import { Tabs } from "./components/Tabs.jsx";
import { ToDoInput } from "./components/ToDoInput.jsx";
import { ToDoList } from "./components/ToDoList.jsx";

function App() {
  const localStorageKey = 'My_ToDo_LocalStorage';

  // lazy init from localStorage
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem(localStorageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {
        // invalid JSON, fall back to default
      }
    }
    return [{ input: "Plan your first todo", complete: false }];
  });

  const [selectedTab, setSelectedTab] = useState('Open');

  function handleToDo(newToDo) {
    const trimmed = newToDo.trim();
    if (!trimmed) return; // ignore empty
    const newToDOList = [...todos, { input: trimmed, complete: false }];
    setTodos(newToDOList);
    // optional: no need to call handleLocalStorage here if you persist with useEffect below
  }

  function handleDoneToDo(index) {
    const newToDos = todos.map((todo, i) =>
      i === index ? { ...todo, complete: true } : todo
    );
    setTodos(newToDos);
  }

  function handleDeleteToDo(index) {
    const newToDos = todos.filter((_, valIndex) => valIndex !== index);
    setTodos(newToDos);
  }

  // persist todos whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(localStorageKey, JSON.stringify(todos));
    } catch (e) {
      console.error("Failed to save todos to localStorage", e);
    }
  }, [todos]);

  return (
    <>
      <Header todos={todos} />

      <Tabs
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
        todos={todos}
      />

      <ToDoList
        selectedTab={selectedTab}
        todos={todos}
        handleDoneToDo={handleDoneToDo}
        handleDeleteToDo={handleDeleteToDo}
      />
      <ToDoInput handleToDo={handleToDo} />
    </>
  );
}

export default App;
