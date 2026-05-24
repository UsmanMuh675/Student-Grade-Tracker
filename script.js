// 1. Data Structure: An array to store student objects
let studentsArray = [];

// Get HTML elements to work with
const nameInput = document.getElementById("studentName");
const gradeInput = document.getElementById("studentGrade");
const addBtn = document.getElementById("addBtn");
const tableBody = document.getElementById("studentTableBody");
const averageDisplay = document.getElementById("averageDisplay");

// 2. Event Handling: Listen for when the "Add Student" button is clicked
addBtn.addEventListener("click", function() {
    // Get values from inputs and clean up spaces
    const nameValue = nameInput.value.trim();
    const gradeValue = gradeInput.value.trim();

    // 3. Validation Rules
    if (nameValue === "") {
        alert("Error: Student name cannot be empty!");
        return; // Stops the function immediately
    }

    if (gradeValue === "" || isNaN(gradeValue)) {
        alert("Error: Please enter a valid number for the grade.");
        return; 
    }

    // Convert grade text to an actual number
    const gradeNumber = Number(gradeValue);

    if (gradeNumber < 0 || gradeNumber > 100) {
        alert("Error: Grade must be a number between 0 and 100.");
        return; 
    }

    // Create a unique ID using the current time timestamp
    const uniqueId = Date.now();

    // Create the student object as required: { id, name, grade }
    const newStudent = {
        id: uniqueId,
        name: nameValue,
        grade: gradeNumber
    };

    // Push the new student object into our array
    studentsArray.push(newStudent);

    // Clear the input fields so the user can type a new student
    nameInput.value = "";
    gradeInput.value = "";

    // Update the visual display and recalculate everything
    updateInterface();
});

// Function to handle removing a student
function deleteStudent(studentId) {
    // Use a simple loop to find and remove the student matching the ID
    for (let i = 0; i < studentsArray.length; i++) {
        if (studentsArray[i].id === studentId) {
            studentsArray.splice(i, 1); // Remove 1 item at index 'i'
            break; // Stop looping because we found the student
        }
    }
    
    // Update the visual display and recalculate everything
    updateInterface();
}

// Function to calculate the average grade
function calculateAverage() {
    if (studentsArray.length === 0) {
        return 0; // Avoid dividing by zero if the list is empty
    }

    let totalSum = 0;
    
    // Loop through array to add up all grades
    for (let i = 0; i < studentsArray.length; i++) {
        totalSum = totalSum + studentsArray[i].grade;
    }

    // Calculate the average
    const average = totalSum / studentsArray.length;
    
    // Round to 2 decimal places so it stays clean
    return average.toFixed(2);
}

// 4. DOM Manipulation Function: Updates the HTML table and average display
function updateInterface() {
    // Clear out the table visually so we don't duplicate old rows
    tableBody.innerHTML = "";

    // Loop through the student array and create an HTML row for each
    for (let i = 0; i < studentsArray.length; i++) {
        const student = studentsArray[i];

        // Create a new table row element <tr>
        const row = document.createElement("tr");

        // Set the inner text/HTML for the row columns
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.grade}</td>
            <td><button class="delete-btn" onclick="deleteStudent(${student.id})">Delete</button></td>
        `;

        // Append the new row to our table body
        tableBody.appendChild(row);
    }

    // Update the average text on the screen
    averageDisplay.innerText = calculateAverage();
}