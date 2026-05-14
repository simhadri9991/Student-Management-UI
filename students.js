// State: Using Arrays and Objects
let students = [];

const studentForm = document.getElementById('studentForm');
const studentList = document.getElementById('studentList');

// Regex: Basic validation for Name (at least 2 letters, spaces allowed)
const validateName = (name) => /^[a-zA-Z\s]{2,}$/.test(name);

// Event: onsubmit for adding students
studentForm.onsubmit = (event) => {
    event.preventDefault();

    // DOM Manipulation: getElementById
    const nameInput = document.getElementById('name');
    const ageInput = document.getElementById('age');
    const courseInput = document.getElementById('course');

    // Human-friendly Validation
    if (!validateName(nameInput.value)) {
        alert("Please enter a valid student name (minimum 2 letters).");
        return;
    }

    // Creating the Student Object
    const studentEntry = {
        id: Date.now(), // Unique identifier
        name: nameInput.value.trim(),
        age: ageInput.value,
        course: courseInput.value.trim()
    };

    // Update Data Management
    students.push(studentEntry);
    
    studentForm.reset();
    renderRegistry();
};

// Event: onclick for deletion
const removeStudent = (id) => {
    students = students.filter(item => item.id !== id);
    renderRegistry();
};

// Rendering: Using ES6 map() and template literals
const renderRegistry = () => {
    if (students.length === 0) {
        studentList.innerHTML = `<tr><td colspan="4" class="empty-msg">No students enrolled yet.</td></tr>`;
        return;
    }

    studentList.innerHTML = students.map(student => `
        <tr>
            <td class="fw-medium">${student.name}</td>
            <td>${student.age}</td>
            <td><span class="course-pill">${student.course}</span></td>
            <td>
                <button class="action-btn delete" onclick="removeStudent(${student.id})">
                    Remove
                </button>
            </td>
        </tr>
    `).join('');
};

// Initial render
renderRegistry();