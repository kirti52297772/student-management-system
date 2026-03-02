// Show all students
exports.getAllStudents = (req, res) => {
    const students = [
        { name: 'Alice', age: 20, id: 1 },
        { name: 'Bob', age: 22, id: 2 }
    ];
    res.render('index', { students });
};

// Show edit form
exports.showEditForm = (req, res) => {
    const student = { name: 'Alice', age: 20, id: req.params.id };
    res.render('edit', { student });
};