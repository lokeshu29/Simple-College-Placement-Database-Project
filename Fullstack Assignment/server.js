const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

// Question 2: Create a simple Express.js application by installing packages (express, body-parser)
const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// Serve static files from the 'public' directory
app.use(express.static('public'));

// Question 3: Build a simple student placement database using MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/student_placement')
    .then(() => console.log('✅ Connected to MongoDB database (student_placement)'))
    .catch(err => {
        console.error('❌ MongoDB connection error:', err.message);
        console.log('💡 Note: Ensure MongoDB is installed and running locally on standard port 27017.');
    });

// Define Mongoose Schema and Model
const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    company: { type: String, required: true }
});

const Student = mongoose.model('Student', studentSchema);

// Question 2: Implement routes for adding and retrieving student data
// Question 2: Apply async/await in your route handlers

// -- RETRIEVE ROUTE --
app.get('/api/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        console.error('Error fetching students:', error);
        res.status(500).json({ error: 'Failed to fetch students' });
    }
});

// -- ADD ROUTE --
app.post('/api/students', async (req, res) => {
    try {
        const { name, company } = req.body;
        if (!name || !company) {
            return res.status(400).json({ error: 'Name and company are required' });
        }

        const newStudent = new Student({ name, company });
        await newStudent.save(); // Asynchronous DB operation
        
        res.status(201).json({ message: 'Student created successfully', student: newStudent });
    } catch (error) {
        console.error('Error adding student:', error);
        res.status(500).json({ error: 'Failed to add student to database' });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
