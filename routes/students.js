const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { Parser } = require('json2csv');

const dataPath = path.join(__dirname, '../data/students.json');

const getStudents = () => {
    try { return JSON.parse(fs.readFileSync(dataPath, 'utf8')); } 
    catch (err) { return []; }
};
const saveStudents = (data) => fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

const calculateGrade = (marks) => {
    if (!marks || marks.length === 0) return 'N/A';
    const avg = marks.reduce((a, b) => a + b, 0) / marks.length;
    if (avg >= 90) return 'A';
    if (avg >= 80) return 'B';
    if (avg >= 70) return 'C';
    if (avg >= 60) return 'D';
    return 'F';
};

// Get all (Search, Filter, Pagination)
router.get('/', (req, res) => {
    let students = getStudents();
    const { search, course, page = 1, limit = 10 } = req.query;

    if (search) {
        students = students.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
    }
    if (course) {
        students = students.filter(s => s.course.toLowerCase() === course.toLowerCase());
    }

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginated = students.slice(startIndex, endIndex);

    res.json({ total: students.length, page: Number(page), limit: Number(limit), data: paginated });
});

// CSV Export
router.get('/export', (req, res) => {
    const students = getStudents();
    try {
        const parser = new Parser();
        const csv = parser.parse(students);
        res.header('Content-Type', 'text/csv');
        res.attachment('students.csv');
        return res.send(csv);
    } catch (err) {
        return res.status(500).json({ error: 'Failed to export CSV' });
    }
});

// Create
router.post('/', (req, res) => {
    const students = getStudents();
    const newStudent = req.body;
    newStudent.id = Date.now().toString();
    newStudent.grade = calculateGrade(newStudent.marks || []);
    students.push(newStudent);
    saveStudents(students);
    res.status(201).json(newStudent);
});

// Read single
router.get('/:id', (req, res) => {
    const students = getStudents();
    const student = students.find(s => s.id === req.params.id);
    if (student) res.json(student);
    else res.status(404).json({ message: 'Student not found' });
});

// Update
router.put('/:id', (req, res) => {
    const students = getStudents();
    const index = students.findIndex(s => s.id === req.params.id);
    if (index !== -1) {
        students[index] = { ...students[index], ...req.body };
        students[index].grade = calculateGrade(students[index].marks || []);
        saveStudents(students);
        res.json(students[index]);
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

// Delete
router.delete('/:id', (req, res) => {
    let students = getStudents();
    const filtered = students.filter(s => s.id !== req.params.id);
    if (students.length !== filtered.length) {
        saveStudents(filtered);
        res.json({ message: 'Student deleted' });
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

module.exports = router;
