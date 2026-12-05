
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const searchInput = document.getElementById("searchInput");

const studentName = document.getElementById("studentName");
const rollNumber = document.getElementById("rollNumber");
const email = document.getElementById("email");
const course = document.getElementById("course");
const phone = document.getElementById("phone");

const editIndex = document.getElementById("editIndex");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");

// Save records in Local Storage
function saveStudents() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

// Display student records
function displayStudents(filter = "") {

    studentTable.innerHTML = "";

    const filteredStudents = students
        .map((student, index) => ({ student, index }))
        .filter(({ student }) =>
            student.name.toLowerCase().includes(filter) ||
            student.roll.toLowerCase().includes(filter)
        );

    document.getElementById("noRecords").hidden =
        filteredStudents.length !== 0;

    filteredStudents.forEach(({ student, index }, i) => {

        const row = document.createElement("tr");

        const values = [
            i + 1,
            student.name,
            student.roll,
            student.email,
            student.course,
            student.phone
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => editStudent(index));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => deleteStudent(index));

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        studentTable.appendChild(row);
    });
}

// CREATE and UPDATE student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        name: studentName.value.trim(),
        roll: rollNumber.value.trim(),
        email: email.value.trim(),
        course: course.value,
        phone: phone.value.trim()
    };

    if (Object.values(student).some(value => !value)) {
        alert("Please fill all fields.");
        return;
    }

    const duplicate = students.some((item, index) =>
        item.roll.toLowerCase() === student.roll.toLowerCase() &&
        index !== Number(editIndex.value)
    );

    if (duplicate) {
        alert("Roll number already exists!");
        return;
    }

    // UPDATE operation
    if (editIndex.value !== "") {

        students[Number(editIndex.value)] = student;

        alert("Student updated successfully!");

    } else {

        // CREATE operation
        students.push(student);

        alert("Student added successfully!");
    }

    saveStudents();
    displayStudents();
    resetForm();
});

// EDIT student
function editStudent(index) {

    const student = students[index];

    studentName.value = student.name;
    rollNumber.value = student.roll;
    email.value = student.email;
    course.value = student.course;
    phone.value = student.phone;

    editIndex.value = index;

    formTitle.textContent = "Update Student";
    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// DELETE student
function deleteStudent(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

        students.splice(index, 1);

        saveStudents();
        displayStudents();

        resetForm();

        alert("Student deleted successfully!");
    }
}

// Reset form
function resetForm() {

    studentForm.reset();

    editIndex.value = "";

    formTitle.textContent = "Add Student";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}

// Cancel editing
cancelBtn.addEventListener("click", resetForm);

// SEARCH student
searchInput.addEventListener("input", function() {

    const filter = this.value.trim().toLowerCase();

    displayStudents(filter);
});

// Initial display
displayStudents();
