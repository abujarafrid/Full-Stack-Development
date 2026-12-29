const  form = document.getElementById("studentForm");

form.addEventListener("submit", function(event) {
    event.preventDefault(); 
const name = document.getElementById("name").value; 
const email = document.getElementById("email").value;
const department = document.getElementById("department").value;
const gender = document.getElementById("gender").value;



const message = document.getElementById("message");

const studentInfo = document.getElementById("studentInfo");


if (name === "" || email === "" || department === "") {
    message.textContent = "Please fill in all fields.";
    message.style.color = "red"
    studentInfo.innerHTML = "";
    return;

}   

if (name.length < 3) {
    message.textContent = "Name must be at least 3 characters long.";
    message.style.color = "red";
    studentInfo.innerHTML = "";
    return;
}
else {
    message.textContent = "Form submitted successfully!";
    message.style.color = "green";
    studentInfo.innerHTML = `
        <h2>Student Information</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Department:</strong> ${department}</p>
        <p><strong>Gender:</strong> ${gender}</p>
    `;
    console.log( "Name:", name);
    console.log( "Email:", email);
    console.log( "Department:", department);
    console.log( "Gender:", gender);

}
});

form.addEventListener("reset", function() {
 document.getElementById("message").textContent = "";
 document.getElementById("studentInfo").innerHTML = "";
});

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}