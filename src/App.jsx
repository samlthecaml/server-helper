import React, { useState, useEffect } from 'react'
import './App.css'
import { getTimeAgo, getUrgencyClass, saveToLocalStorage, sortTasksByUrgency } from './utils'

function App() {
  const [selectedTable, setSelectedTable] = useState(null)
  const [tasks, setTasks] = useState([])
  const [showMoreItems, setShowMoreItems] = useState(false)
  const [tables, setTables] = useState([])

  const moreItems = {
  "Sauces": [
    "Avocado Sauce",
    "Tomatillo Sauce", 
    "Chili Gravy",
    "Ranch",
    "Chipotle Ranch"
  ],
  "Sides": [
    "Rice",
    "Beans",
    "Lemon Wedges",
    "Lime Wedges"
  ],
  "Other": [
    "Drink Refill",
    "Water",
    "Napkins",
    "Silverware"
  ]
}

  useEffect(() => {
    const savedTasks = localStorage.getItem('serverHelperTasks')
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
      }
    
    const savedTables = localStorage.getItem('serverHelperTables')
  if (savedTables) {
    setTables(JSON.parse(savedTables))
  }
}, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setTasks(tasks => [...tasks])
    }, 60000)
    return () => clearInterval(interval)
  }, [])

  const removeTable = (tableNum) => {
    if (confirm(`Remove Table ${tableNum} and all its tasks?`)) {
      const updatedTables = tables.filter(t => t !== tableNum)
      setTables(updatedTables)
      localStorage.setItem('serverHelperTables', JSON.stringify(updatedTables))

      const updatedTasks = tasks.filter(task => task.table !== tableNum)
      setTasks(updatedTasks)
      saveToLocalStorage(updatedTasks)
    }
  }

  const addTask = (item) => {
    const newTask = {
      id: Date.now(),
      table: selectedTable,
      item: item,
      timestamp: Date.now()
    }
    const updatedTasks = [...tasks, newTask]
    setTasks(updatedTasks)
    saveToLocalStorage(updatedTasks)
    console.log("Tasks:", updatedTasks)
    
  }

  const removeTask = (idToRemove) => {
    const updatedTasks = tasks.filter(task => task.id !== idToRemove)
    setTasks(updatedTasks)
    saveToLocalStorage(updatedTasks)
  }

  const addTable = () => {
    const tableNum = prompt("Enter Table Number")
    
    if (tableNum && tableNum.trim() !== "") {
      const num = Number(tableNum)
      
      if (!isNaN(num) && num > 0) {
        if (!tables.includes(num)) {
          const updatedTables = [...tables, num]
          setTables(updatedTables)
          localStorage.setItem('serverHelperTables', JSON.stringify(updatedTables))
        } else {
          alert("Table already added!")
        }
      } else {
        alert("Please enter a valid table number")
      }
    } else {
      alert("Please enter a valid table number")
    }
  }


  return (

    <div className="app">
      <h1>Server Helper</h1>
      
      {selectedTable === null ? (
        <div className="table-selection">

          <h2>Select a Table</h2>

            {tables.sort((a, b) => a - b).map(tableNum => (
              <div key={tableNum} className="table-button-wrapper">

                <button 
                  className="table-select-btn"
                  onClick={() => setSelectedTable(tableNum)}
                >
                  Table {tableNum}
                </button>

                <button
                  className="table-delete-btn"
                  onClick={() => removeTable(tableNum)}
                >
                  🗑️
                </button>
              </div>
          ))}

          <button className="add-table-btn" onClick={addTable}>
            ➕ Add New Table
          </button>

          {tasks.length > 0 && (
            <div className="master-task-list">
              <h2>All Active Tasks</h2>
              {sortTasksByUrgency(tasks).map(task => (
                <div 
                  key={task.id} 
                  className={`master-task-item ${getUrgencyClass(task.timestamp)}`}
                >
                  <div 
                    className="master-task-content"
                    onClick={() => setSelectedTable(task.table)}
                  >
                    <span className="master-task-table">Table {task.table}</span>
                    <span className="master-task-item-name">{task.item}</span>
                    <span className="master-task-time">{getTimeAgo(task.timestamp)}</span>
                  </div>
                  <button 
                    className="master-task-done-btn"
                    onClick={() => removeTask(task.id)}
                  >
                    ✓
                  </button>
                </div>
              ))}
            </div>
    )}
  </div>


      ) : (
  <div className="table-detail">
    <div className="table-header">
      <h2>Table {selectedTable}</h2>
      <button onClick={() => setSelectedTable(null)}>✕</button>
    </div>
    
    <div className="quick-switcher">
      {tables.sort((a, b) => a - b).map(tableNum => (
        <button 
          key={tableNum}
          className={tableNum === selectedTable ? 'active' : ''}
          onClick={() => setSelectedTable(tableNum)}
        >
          {tableNum}
        </button>
      ))}
    </div>
    
    <h3>Add Item:</h3>
    <div className="item-buttons">
      <button onClick={() => addTask("Sour Cream")}>🥛 Sour Cream</button>
      <button onClick={() => addTask("Guac")}>🥑 Guac</button>
      <button onClick={() => addTask("Pico")}>🍅 Pico</button>
      <button onClick={() => addTask("Queso")}>🧀 Queso</button>
      <button onClick={() => addTask("Extra Chips")}>🌮 Extra Chips</button>
      <button onClick={() => addTask("Salsa")}>🌶️ Salsa</button>     
      <button onClick={() => addTask("Jalapeños")}>🌶️ Jalapeños</button>
      <button onClick={() => addTask("Tortillas")}>🫓 Tortillas</button>
      <button onClick={() => addTask("Salad")}>🥗 Salad</button>
    </div>

    <button 
      className="more-items-btn"
      onClick={() => setShowMoreItems(true)}
    >
      📋 More Items...
    </button>

    <h3>Current Tasks:</h3>

    <div className="task-list">
      {tasks
        .filter(task => task.table === selectedTable)
        .map(task => (
          <div key={task.id} className={`task-item ${getUrgencyClass(task.timestamp)}`}>
            <div>
              {task.item}
              <div className="task-time">{getTimeAgo(task.timestamp)}</div>
            </div>
            <button onClick={() => removeTask(task.id)}>✓ Done</button>
          </div>
      ))}
    </div>
    {showMoreItems && (
          <div className="modal-overlay" onClick={() => setShowMoreItems(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>More Items</h3>
                <button onClick={() => setShowMoreItems(false)}>✕</button>
              </div>
              
              {Object.keys(moreItems).map(category => (
                <div key={category} className="item-category">
                  <h4>{category}</h4>
                  <div className="category-items">
                    {moreItems[category].map(item => (
                      <button 
                        key={item}
                        onClick={() => {
                          addTask(item)
                          setShowMoreItems(false)
                        }}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
  </div>
)}
</div>
)}

export default App