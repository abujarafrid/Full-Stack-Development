
const form = document.getElementById("studentForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const departmentInput = document.getElementById("department");

const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("search");
const message = document.getElementById("message");

const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const studentCount = document.getElementById("studentCount");


// 1. Load Data from LocalStorage

let students = JSON.parse(
    localStorage.getItem("students")
) || [];

let editId = null;


// 2. Save Data to LocalStorage

function saveStudents() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

}


// 3. Display Students

function displayStudents(data = students) {

    studentList.innerHTML = "";

    studentCount.textContent = students.length;

    if (data.length === 0) {

        studentList.textContent = "No students found.";

        return;

    }

    data.forEach(student => {

        const div = document.createElement("div");

        div.className = "student";

        const info = document.createElement("p");

        info.textContent =
            `${student.name} | ${student.email} | ${student.department}`;


        // Edit Button

        const editBtn = document.createElement("button");

        editBtn.textContent = "Edit";

        editBtn.className = "edit";

        editBtn.addEventListener("click", () => {

            editId = student.id;

            nameInput.value = student.name;

            emailInput.value = student.email;

            departmentInput.value = student.department;

            submitBtn.textContent = "Update Student";

            cancelBtn.hidden = false;

            message.textContent = "Editing student...";

            nameInput.focus();

        });


        // Delete Button

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.className = "delete";

        deleteBtn.addEventListener("click", () => {

            students = students.filter(
                s => s.id !== student.id
            );

            saveStudents();

            displayStudents();

            message.textContent =
                "Student deleted successfully!";

        });


        div.appendChild(info);

        div.appendChild(editBtn);

        div.appendChild(deleteBtn);

        studentList.appendChild(div);

    });

}


// 4. Add and Update Student

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = nameInput.value.trim();

    const email = emailInput.value.trim();

    const department = departmentInput.value;


    // Empty Input Validation

    if (!name || !email || !department) {

        message.textContent = "All fields are required!";

        message.style.color = "red";

        return;

    }


    // Update Student

    if (editId !== null) {

        students = students.map(student =>

            student.id === editId

                ? { ...student, name, email, department }

                : student

        );

        editId = null;

        submitBtn.textContent = "Add Student";

        cancelBtn.hidden = true;

        message.textContent =
            "Student updated successfully!";

    }

    // Add New Student

    else {

        const newStudent = {

            id: Date.now(),

            name: name,

            email: email,

            department: department

        };

        students.push(newStudent);

        message.textContent =
            "Student added successfully!";

    }


    message.style.color = "green";

    saveStudents();

    displayStudents();

    form.reset();

});


// 5. Search Student by Name

searchInput.addEventListener("input", function() {

    const searchText = this.value.toLowerCase().trim();

    const filteredStudents = students.filter(student =>

        student.name.toLowerCase().includes(searchText)

    );

    displayStudents(filteredStudents);

});


// 6. Cancel Edit

cancelBtn.addEventListener("click", function() {

    editId = null;

    form.reset();

    submitBtn.textContent = "Add Student";

    cancelBtn.hidden = true;

    message.textContent = "Edit cancelled.";

    message.style.color = "black";

});


// Initial Display (Page Reload Data)

displayStudents();

