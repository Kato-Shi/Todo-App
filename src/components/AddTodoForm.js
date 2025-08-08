// AddTodoForm.js - This component lets us add new todos
// It's like a form that collects information about a new task

import React, { useState } from 'react'
import './AddTodoForm.css'

function AddTodoForm({ onAddTodo, categories, onAddCategory }) {
  // This is where we store the form data as the user types
  const [formData, setFormData] = useState({
    text: '',
    priority: 'Medium',
    category: 'General',
    dueDate: ''
  })
  
  // This is for adding new categories
  const [newCategory, setNewCategory] = useState('')

  // This function runs when the user types in any input field
  function handleInputChange(event) {
    const { name, value } = event.target
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }))
  }

  // This function runs when the form is submitted
  function handleSubmit(event) {
    event.preventDefault() // This prevents the page from refreshing
    
    // No empty todos
    if (!formData.text.trim()) {
      alert('Please enter a todo!')
      return
    }
    
    // Call the function to add the todo (this comes from the parent component)
    onAddTodo(formData)
    
    // Reset the form to empty
    setFormData({
      text: '',
      priority: 'Medium',
      category: 'General',
      dueDate: ''
    })
  }

  // This function adds a new category
  function handleAddCategory(event) {
    event.preventDefault()
    if (newCategory.trim() && !categories.includes(newCategory.trim())) {
      onAddCategory(newCategory.trim())
      setNewCategory('')
    } else if (categories.includes(newCategory.trim())) {
      alert('Category already exists!')
      console.log('Merong cat')
    } else {
      alert('Please enter a category name!')
      console.log('No input in cat name')
    }
  }

  return (
    <div className="add-todo-section">
      <h3>Add New Todo</h3>
      
      <form onSubmit={handleSubmit} className="add-todo-form">
        {/* Todo Text Input */}
        <div className="form-group">
          <label htmlFor="todo-text">What do you need to do?</label>
          <input
            type="text"
            id="todo-text"
            name="text"
            value={formData.text}
            onChange={handleInputChange}
            placeholder="Enter your todo here..."
            required
          />
        </div>

        {/* Priority Selection */}
        <div className="form-group">
          <label htmlFor="priority">Priority Level:</label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleInputChange}
          >
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
        </div>

        {/* Category Selection */}
        <div className="form-group">
          <label htmlFor="category">Category:</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleInputChange}
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Due Date Input */}
        <div className="form-group">
          <label htmlFor="due-date">Due Date (optional):</label>
          <input
            type="date"
            id="due-date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleInputChange}
          />
        </div>

        {/* Submit Button */}
        <button type="submit" className="add-button">
          Add Todo
        </button>
      </form>

      {/* Add New Category Section */}
      <div className="add-category-section">
        <h4>Add New Category</h4>
        <form onSubmit={handleAddCategory} className="add-category-form">
          <input
            type="text"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="Enter new category name..."
          />
          <button type="submit">Add Category</button>
        </form>
      </div>
    </div>
  )
}

export default AddTodoForm
