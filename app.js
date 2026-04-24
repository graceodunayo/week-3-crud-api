require("dotenv").config();  // Load environment variables from .env file

const express = require("express");
const app = express();

//body parser middleware
app.use(express.json());

let todos = [
    { id: 1, title: "Learn Node.js", completed: false },
    { id: 2, title: "Build a CRUD API", completed: false },
];

// Get all todos
app.get("/todos", (req, res) => {
    res.status(200).json(todos);   //send array as JSON response
});

// POST NEW-Create
app.post("/todos", (req, res) => {
    const newTodo = {id: todos.length + 1, ...req.body };  // Generate a new ID based on the length of the array
    todos.push(newTodo);  // Add the new todo to the array
    res.status(201).json(newTodo);  // Send the newly created todo as a response
});

// PATCH UPDATE - PARTIAL
app.patch("/todos/:id", (req, res) => {
    const todo = todos.find((t) => t.id === parseInt(req.params.id));  // Find the todo by ID
    if (!todo) return res.status(404).json({ message: "Todo not found" });  // If not found, send a 404 response
        Object.assign(todo, req.body);  // Merge: e.g., [[completed: true]]
        res.status(200).json(todo);  // Send the updated todo as a response
    
});

// DELETE Remove
app.delete("/todos/:id", (req, res) => {
    const id = parseInt(req.params.id);  // Get the ID from the request parameters
    const initiallength = todos.length;  // Store the initial length of the todos array
    todos = todos.filter((t) => t.id !== id);  // Filter out the todo with the specified ID
    if (todos.length === initiallength)    return res.status(404).json({ message: "Todo not found" });  // If no todo was removed, send a 404 response
        res.status(204).send();  // Send a 204 No Content response if the todo was successfully deleted

});

app.use((err, req, res, next) => {
    res.status(500).json({ message: err.message });  // Global error handling middleware
});

const PORT = process.env.PORT // Use the PORT environment variable or default to 3000
app.listen(PORT, () => {
    console.log(`APP is running on port ${PORT}`);
});
