// TodoItem.js - shows one todo item
// this component displays a single todo and lets you edit it

import React, { useState } from 'react'
import './TodoItem.css'

function TodoItem(props) {
  // get all the props we need
  const todo = props.todo
  const onToggle = props.onToggle
  const onDelete = props.onDelete
  const onEdit = props.onEdit
  const isEditing = props.isEditing
  const onStartEdit = props.onStartEdit
  const onCancelEdit = props.onCancelEdit
  const categories = props.categories
  const isOverdue = props.isOverdue

  // state for editing - we need to keep track of what user is typing
  const [editData, setEditData] = useState({
    text: todo.text || '',
    priority: todo.priority || 'Medium',
    category: todo.category || 'General',
    dueDate: todo.dueDate || ''
  })

  // function to save the edit
  function handleSaveEdit() {
    // check if text is not empty
    if (editData.text && editData.text.trim() !== '') {
      onEdit(todo.id, editData)
    } else {
      alert('You need to enter some text!')
      return
    }
  }

  // function to cancel editing
  function handleCancelEdit() {
    // reset the form data back to original values
    setEditData({
      text: todo.text || '',
      priority: todo.priority || 'Medium', 
      category: todo.category || 'General',
      dueDate: todo.dueDate || ''
    })
    onCancelEdit()
  }

  // function to handle when user types in the form
  function handleEditChange(event) {
    const name = event.target.name
    const value = event.target.value
    
    // update the state with new value
    setEditData(function(prevData) {
      return {
        ...prevData,
        [name]: value
      }
    })
  }

  // function to get the right CSS class for priority
  function getPriorityColor() {
    if (todo.priority === 'High') {
      return 'priority-high'
    } else if (todo.priority === 'Medium') {
      return 'priority-medium' 
    } else if (todo.priority === 'Low') {
      return 'priority-low'
    } else {
      return 'priority-medium' // default
    }
  }

  // if we're in editing mode, show the edit form
  if (isEditing === true) {
    return (
      <li className="todo-item editing">
        <div className="edit-form">
          <input
            type="text"
            name="text"
            value={editData.text}
            onChange={handleEditChange}
            className="edit-text-input"
            placeholder="Type your todo here..."
          />
          
          <select
            name="priority"
            value={editData.priority}
            onChange={handleEditChange}
            className="edit-select"
          >
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
          
          <select
            name="category"
            value={editData.category}
            onChange={handleEditChange}
            className="edit-select"
          >
            {categories.map(function(category) {
              return (
                <option key={category} value={category}>
                  {category}
                </option>
              )
            })}
          </select>
          
          <input
            type="date"
            name="dueDate"
            value={editData.dueDate}
            onChange={handleEditChange}
            className="edit-date-input"
          />
          
          <div className="edit-buttons">
            <button onClick={handleSaveEdit} className="save-btn">
              Save Changes
            </button>
            <button onClick={handleCancelEdit} className="cancel-btn">
              Cancel
            </button>
          </div>
        </div>
      </li>
    )
  }

  // normal view - just show the todo info
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}>
      {/* checkbox for completing the todo */}
      <input
        type="checkbox"
        checked={todo.completed || false}
        onChange={function() {
          onToggle(todo.id)
        }}
        className="todo-checkbox"
      />
      
      {/* the main content area */}
      <div className="todo-content">
        <span className={`todo-text ${todo.completed ? 'completed-text' : ''}`}>
          {todo.text}
        </span>
        
        {/* show the details like priority, category, due date */}
        <div className="todo-details">
          <span className={`priority-badge ${getPriorityColor()}`}>
            {todo.priority}
          </span>
          
          <span className="category-badge">
            {todo.category}
          </span>
          
          {todo.dueDate && (
            <span className={`due-date ${isOverdue ? 'overdue-date' : ''}`}>
              Due: {todo.dueDate}
            </span>
          )}
        </div>
      </div>
      
      {/* buttons for editing and deleting */}
      <div className="todo-actions">
        <button onClick={onStartEdit} className="edit-btn">
          Edit
        </button>
        <button onClick={function() {
          onDelete(todo.id)
        }} className="delete-btn">
          Delete
        </button>
      </div>
    </li>
  )
}

export default TodoItem
