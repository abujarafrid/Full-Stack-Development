
const loadBtn = document.getElementById("loadBtn");

const studentList = document.getElementById("studentList");

const message = document.getElementById("message");

const searchInput = document.getElementById("searchInput");

let allStudents = [];


// Load Students from API
async function loadStudents() {

    message.textContent = "Loading...";
    message.className = "";

    studentList.innerHTML = "";

    loadBtn.disabled = true;

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Failed to load students!");
        }

        const students = await response.json();

        allStudents = students;

        searchInput.value = "";

        displayStudents(allStudents);

        message.textContent =
            "Students loaded successfully! Total: " + students.length;

        message.className = "success";

    } catch (error) {

        message.textContent =
            "Error: " + error.message;

        message.className = "error";

    } finally {

        loadBtn.disabled = false;

    }
}


// Display Students
function displayStudents(students) {

    studentList.innerHTML = "";

    if (students.length === 0) {

        message.textContent = "No students found!";

        message.className = "error";

        return;
    }

    students.forEach(student => {

        const div = document.createElement("div");

        div.className = "student";

        const name = document.createElement("h3");

        name.textContent = student.name;

        const email = document.createElement("p");

        email.textContent = "Email: " + student.email;

        const city = document.createElement("p");

        city.textContent = "City: " + student.address.city;

        div.appendChild(name);

        div.appendChild(email);

        div.appendChild(city);

        studentList.appendChild(div);

    });

}


// Search Student by Name
searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredStudents = allStudents.filter(student => {

        return student.name.toLowerCase().includes(searchText);

    });

    displayStudents(filteredStudents);

});


// Load Button Event
loadBtn.addEventListener("click", loadStudents);

