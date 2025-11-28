# React To-Do App

A simple, clean, and beginner-friendly To-Do application built using React. It supports adding tasks, marking them as done, deleting tasks, switching between tabs, and also persists your todos using localStorage so your tasks stay even after you refresh the page.

## Features
- Add new todos
- Mark todos as completed
- Delete todos
- Tabs to switch between Open / Completed todos
- Auto-save to localStorage
- Loads saved todos on page refresh
- Modular component structure

## Project Structure
src/
│ App.jsx
│
└── components/
   │ Header.jsx
   │ Tabs.jsx
   │ ToDo.jsx
   │ ToDoCard.jsx
   │ ToDoInput.jsx
   │ ToDoList.jsx

## How It Works

### 1. Initial Load (LocalStorage Lazy Initialization)
The app first tries to read todos from localStorage. If valid data exists, it loads that. Otherwise, it starts with a default todo.

### 2. Add a Todo
When the user submits text, it is trimmed, validated, and added as a new todo object.

### 3. Mark Todo as Completed
A todo is marked complete by updating its `complete` property.

### 4. Delete Todo
Todos are deleted using array filtering based on index.

### 5. Save to LocalStorage Automatically
With useEffect, every time the todos array changes, it is saved to localStorage.

## Installation & Setup
npm install  
npm run dev

