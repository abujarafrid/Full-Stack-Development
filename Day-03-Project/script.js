
const students = [];

// Input elements
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const departmentInput = document.getElementById("department");
const marksInput = document.getElementById("marks");

// Buttons
const addBtn = document.getElementById("addBtn");
const allBtn = document.getElementById("allBtn");
const passedBtn = document.getElementById("passedBtn");

// Display elements
const studentList = document.getElementById("studentList");
const totalStudents = document.getElementById("totalStudents");
const averageMarks = document.getElementById("averageMarks");
const studentNames = document.getElementById("studentNames");


// Add Student Function
function addStudent() {

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const department = departmentInput.value.trim();
    const marks = Number(marksInput.value);

    // Validation
    if (
        name === "" ||
        email === "" ||
        department === "" ||
        marksInput.value === "" ||
        marks < 0 ||
        marks > 100
    ) {
        alert("Please enter valid information!");
        return;
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email!");
        return;
    }

    // Unique ID
    const id = Date.now();

    // Student Object
    const student = {
        id: id,
        name: name,
        email: email,
        department: department,
        marks: marks,
        result: marks >= 40 ? "Pass" : "Fail"
    };

    // Add to Array
    students.push(student);

    displayStudents(students);
    updateStatistics();
    displayStudentNames();

    // Clear Input
    nameInput.value = "";
    emailInput.value = "";
    departmentInput.value = "";
    marksInput.value = "";
}


// Display Students Function
function displayStudents(studentArray) {

    studentList.innerHTML = "";

    studentArray.forEach(function(student) {

        const div = document.createElement("div");

        div.className = "student";

        const id = document.createElement("p");
        id.textContent = "ID: " + student.id;

        const name = document.createElement("p");
        name.textContent = "Name: " + student.name;

        const email = document.createElement("p");
        email.textContent = "Email: " + student.email;

        const department = document.createElement("p");
        department.textContent = "Department: " + student.department;

        const marks = document.createElement("p");
        marks.textContent = "Marks: " + student.marks;

        const result = document.createElement("p");
        result.textContent = "Result: " + student.result;

        result.className =
            student.result === "Pass" ? "pass" : "fail";

        // Delete Button
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "deleteBtn";

        deleteBtn.addEventListener("click", function() {
            deleteStudent(student.id);
        });

        div.append(
            id,
            name,
            email,
            department,
            marks,
            result,
            deleteBtn
        );

        studentList.appendChild(div);

    });
}


// Delete Student Function
function deleteStudent(id) {

    const index = students.findIndex(function(student) {
        return student.id === id;
    });

    if (index !== -1) {
        students.splice(index, 1);
    }

    displayStudents(students);
    updateStatistics();
    displayStudentNames();
}


// Filter Passed Students
function showPassedStudents() {

    const passedStudents = students.filter(function(student) {
        return student.marks >= 40;
    });

    displayStudents(passedStudents);
}


// Update Statistics
function updateStatistics() {

    totalStudents.textContent = students.length;

    if (students.length === 0) {
        averageMarks.textContent = 0;
        return;
    }

    const totalMarks = students.reduce(function(total, student) {
        return total + student.marks;
    }, 0);

    const average = totalMarks / students.length;

    averageMarks.textContent = average.toFixed(2);
}


// Display Student Names using map()
function displayStudentNames() {

    const names = students.map(function(student) {
        return student.name;
    });

    studentNames.textContent = names.join(", ");
}


// Button Events
addBtn.addEventListener("click", addStudent);

allBtn.addEventListener("click", function() {
    displayStudents(students);
});

passedBtn.addEventListener("click", showPassedStudents);
