const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/students.json');
const getStudents = () => {
    try { return JSON.parse(fs.readFileSync(dataPath, 'utf8')); } 
    catch (err) { return []; }
};

router.get('/', (req, res) => {
    const students = getStudents();
    const totalStudents = students.length;
    const avgAttendance = students.reduce((acc, curr) => acc + (curr.attendance || 0), 0) / (totalStudents || 1);
    
    const gradeDistribution = students.reduce((acc, curr) => {
        acc[curr.grade] = (acc[curr.grade] || 0) + 1;
        return acc;
    }, {});

    res.json({
        totalStudents,
        averageAttendance: avgAttendance.toFixed(2) + '%',
        gradeDistribution
    });
});

module.exports = router;
