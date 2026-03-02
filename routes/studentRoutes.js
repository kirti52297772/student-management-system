const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Show all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    res.render('students', { students });
  } catch (err) {
    res.send('Error fetching students');
  }
});
// Show Add Student Form
router.get('/add', (req, res) => {
  res.render('addStudent');
});

// Save Student to Database
router.post('/add', async (req, res) => {
  try {
    const { name, age, course } = req.body;

    const newStudent = new Student({
      name,
      age,
      course
    });

    await newStudent.save();
    res.redirect('/students');
  } catch (err) {
    res.send('Error saving student');
  }
});
// Delete Student
router.get('/delete/:id', async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect('/students');
  } catch (err) {
    res.send('Error deleting student');
  }
});
module.exports = router;
// Show Edit Form
router.get('/edit/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    res.render('editStudent', { student });
  } catch (err) {
    res.send('Error loading student');
  }
});

// Update Student
router.post('/edit/:id', async (req, res) => {
  try {
    const { name, age, course } = req.body;

    await Student.findByIdAndUpdate(req.params.id, {
      name,
      age,
      course
    });

    res.redirect('/students');
  } catch (err) {
    res.send('Error updating student');
  }
});