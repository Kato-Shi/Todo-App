// App.js - Main component for our TODO app
// This is where everything starts!

import React from 'react'
import './App.css'
import TodoList from './components/TodoList'

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>My TODO App</h1>
        <p> Test Todo Enhanced V1!</p>
      </header>
      <main>
        <TodoList />
      </main>
    </div>
  )
}

export default App
