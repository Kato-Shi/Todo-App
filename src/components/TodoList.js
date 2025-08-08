// TodoList.js - main component that manages all todos
// this is the main container that holds everything together

import React, { useState, useEffect } from 'react'
import TodoItem from './TodoItem'
import AddTodoForm from './AddTodoForm'
import './TodoList.css'

function TodoList() {
  // state for todos - this holds all our todo items
  const [todos, setTodos] = useState([])
  
  // state for search and filters
  const [searchText, setSearchText] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  
  // state for editing - keeps track of which todo is being edited
  const [editingId, setEditingId] = useState(null)
  
  // state for categories - we start with some default ones
  const [categories, setCategories] = useState(['General', 'Work', 'Personal', 'Shopping'])

  // load todos from localStorage when component mounts
  useEffect(function() {
    const savedTodos = localStorage.getItem('todos')
    if (savedTodos) {
      try {
        const parsedTodos = JSON.parse(savedTodos)
        setTodos(parsedTodos)
      } catch (error) {
        console.log('Error loading todos:', error)
        setTodos([])
      }
    }
  }, [])

  // save todos to localStorage whenever todos change
  useEffect(function() {
    try {
      localStorage.setItem('todos', JSON.stringify(todos))
    } catch (error) {
      console.log('Error saving todos:', error)
    }
  }, [todos])

  // function to add a new todo
  function addTodo(todoData) {
    // check if text is not empty
    if (!todoData.text || todoData.text.trim() === '') {
      alert('Please enter a todo!')
      return
    }
    
    // create new todo object
    const newTodo = {
      id: Date.now(), // use current timestamp as unique id
      text: todoData.text.trim(),
      completed: false,
      priority: todoData.priority || 'Medium',
      category: todoData.category || 'General',
      dueDate: todoData.dueDate || ''
    }
    
    // add new todo to the list
    setTodos(function(prevTodos) {
      return [...prevTodos, newTodo]
    })
  }

  // function to toggle todo completion
  function toggleTodo(id) {
    setTodos(function(prevTodos) {
      return prevTodos.map(function(todo) {
        if (todo.id === id) {
          return { ...todo, completed: !todo.completed }
        } else {
          return todo
        }
      })
    })
  }

  // function to delete a todo
  function deleteTodo(id) {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      setTodos(function(prevTodos) {
        return prevTodos.filter(function(todo) {
          return todo.id !== id
        })
      })
    }
  }

  // function to edit a todo
  function editTodo(id, updatedTodo) {
    if (!updatedTodo.text || updatedTodo.text.trim() === '') {
      alert('Todo text cannot be empty!')
      return
    }
    
    setTodos(function(prevTodos) {
      return prevTodos.map(function(todo) {
        if (todo.id === id) {
          return { ...todo, ...updatedTodo }
        } else {
          return todo
        }
      })
    })
    setEditingId(null) // stop editing
  }

  // function to add a new category
  function addCategory(categoryName) {
    if (categoryName && !categories.includes(categoryName)) {
      setCategories(function(prevCategories) {
        return [...prevCategories, categoryName]
      })
    } else if (categories.includes(categoryName)) {
      alert('Category already exists!')
    }
  }

  // function to check if a todo is overdue
  function isOverdue(dueDate) {
    if (!dueDate) return false
    const today = new Date()
    const due = new Date(dueDate)
    return due < today
  }

  // filter and sort todos
  let filteredTodos = todos.filter(function(todo) {
    // filter by search text
    const matchesSearch = todo.text.toLowerCase().includes(searchText.toLowerCase())
    
    // filter by status
    let matchesStatus = true
    if (filterStatus === 'active') {
      matchesStatus = !todo.completed
    } else if (filterStatus === 'completed') {
      matchesStatus = todo.completed
    } else if (filterStatus === 'overdue') {
      matchesStatus = isOverdue(todo.dueDate)
    }
    
    // filter by category
    const matchesCategory = filterCategory === 'all' || todo.category === filterCategory
    
    return matchesSearch && matchesStatus && matchesCategory
  })

  // sort todos by priority
  const priorityOrder = { 'High': 1, 'Medium': 2, 'Low': 3 }
  filteredTodos.sort(function(a, b) {
    return priorityOrder[a.priority] - priorityOrder[b.priority]
  })

  // count completed todos
  const completedCount = todos.filter(function(todo) {
    return todo.completed
  }).length

  return (
    <div className="todo-list-container">
      {/* search and filter section */}
      <div className="search-filter-section">
        <input
          type="text"
          placeholder="Search todos..."
          value={searchText}
          onChange={function(e) {
            setSearchText(e.target.value)
          }}
          className="search-input"
        />
        
        <select 
          value={filterStatus} 
          onChange={function(e) {
            setFilterStatus(e.target.value)
          }}
          className="filter-select"
        >
          <option value="all">All Todos</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
          <option value="overdue">Overdue</option>
        </select>
        
        <select 
          value={filterCategory} 
          onChange={function(e) {
            setFilterCategory(e.target.value)
          }}
          className="filter-select"
        >
          <option value="all">All Categories</option>
          {categories.map(function(category) {
            return (
              <option key={category} value={category}>{category}</option>
            )
          })}
        </select>
      </div>

      {/* add todo form */}
      <AddTodoForm 
        onAddTodo={addTodo} 
        categories={categories}
        onAddCategory={addCategory}
      />

      {/* todo items list */}
      <div className="todos-section">
        {filteredTodos.length === 0 ? (
          <p className="no-todos">No todos found. Add one above!</p>
        ) : (
          <ul className="todo-items-list">
            {filteredTodos.map(function(todo) {
              return (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                  isEditing={editingId === todo.id}
                  onStartEdit={function() {
                    setEditingId(todo.id)
                  }}
                  onCancelEdit={function() {
                    setEditingId(null)
                  }}
                  categories={categories}
                  isOverdue={isOverdue(todo.dueDate)}
                />
              )
            })}
          </ul>
        )}
      </div>

      {/* stats section */}
      <div className="todo-stats">
        <p>Total: {todos.length} | Completed: {completedCount} | Remaining: {todos.length - completedCount}</p>
      </div>
    </div>
  )
}

export default TodoList
