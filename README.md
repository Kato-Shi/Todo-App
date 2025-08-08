# My TODO App

A simple Todo App made using React

## Features

### Set your priority levels
- **High Priority** - Gives out a Red badge for urgent tasks
- **Medium Priority** - Gives an Orange badge for normal tasks  
- **Low Priority** - Sets a Green badge for less urgent tasks
- Todos are predeterminedly sorted of by priority (High first, then Medium, lastly Low)

### Determine your Categories or Tags
- Pre-logged categories: General, Work, Personal, Shopping
- Can add new categories dynamically
- Has a Filter todos by category

### Implemented Due Dates
- Set due dates for todos
- Overdue todos are highlighted in red
- Filter to show only overdue items

### Search and Filter
- Search todos by their text content
- Filter by status: All, Active, Completed, Overdue
- Filter by category
- Combine multiple filters

### Edit Functionality
- Edit todo text, priority, category, and due date
- Inline editing with save/cancel options
- Implemented validation to prevent empty todos

### Data Persistence
- Todos are saved in browser's localStorage
- Data persists between each session only within the localstorage

## How to Use

1. **Add a Todo**: Fill out the form at the top with todo description, priority, category, and optional due date
2. **To Mark Complete**: Click the checkbox next to a todo to mark it as done
3. **Edit Todo**: Click the "Edit" button to modify a todo
4. **Delete Todo**: Click the "Delete" button to remove a todo (erase the selected task)
5. **Search**: Use the search bar to find specific todos
6. **Filter**: Use the dropdown menus to filter by status or category
7. **Add Categories**: Use the "Add New Category" section to create custom categories

## Project Structure


src/
├── App.js              # Main app component
├── App.css             # Main app styles
├── components/
│   ├── TodoList.js     # Main todo list container
│   ├── TodoList.css    # Todo list styles
│   ├── TodoItem.js     # Individual todo item component
│   ├── TodoItem.css    # Todo item styles
│   ├── AddTodoForm.js  # Form to add new todos
│   └── AddTodoForm.css # Form styles



## Getting Started

1. Make sure you have Node.js installed
2. Clone this repository
3. Run `npm install` to install dependencies in the opened folder terminal
4. Run `npm start` to start the development server
5. Open [http://localhost:3000](http://localhost:3000) in your browser
6. Enjoy using the todo app


