const express = require('express');
const app = express();

// Student data
let students = [
    { id: 1, name: 'Priya', branch: 'CSE', age: 20 },
    { id: 2, name: 'Rahul', branch: 'IT', age: 21 },
    { id: 3, name: 'Neha', branch: 'ECE', age: 21 },
    { id: 4, name: 'Rahul', branch: 'CSE', age: 20 }
];

// GET ROUTE
app.get('/students', (req, res) => {
    res.json(students);
});

// GET student by ID
app.get('/students/:id', (req, res) => {
    const id = Number(req.params.id);
    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: 'Student not found'
        });
    }

    res.json(student);
});

// Start server
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});