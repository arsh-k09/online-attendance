// script.js


// LOGIN CHECK

if (localStorage.getItem("loggedIn") !== "true") {

    window.location.href = "login.html";

}



// LOAD STUDENTS FROM LOCAL STORAGE

let students =
    JSON.parse(localStorage.getItem("students")) || [];




// AUTO NAME FIND

function findStudent() {

    let rollNo =
        document.getElementById("rollNo").value;

    let studentName =
        document.getElementById("name");

    let found =
        students.find(function (student) {

            return student.roll == rollNo;

        });

    if (found) {

        studentName.value = found.name;

    }

    else {

        studentName.value = "";

    }

}




// PAGE LOAD

window.onload = function () {

    loadTable();

}




// MARK ATTENDANCE

function markAttendance() {

    let rollNo =
        document.getElementById("rollNo").value;

    let name =
        document.getElementById("name").value;

    let className =
        document.getElementById("className").value;

    let section =
        document.getElementById("section").value;

    let status =
        document.getElementById("status").value;

    // IF ROLL NUMBER EMPTY

    if (
        rollNo === "" ||
        className === "" ||
        section === ""
    ) {

        alert("Please Fill All Details");

        return;

    }

    // IF STUDENT NOT FOUND

    if (name === "") {

        name = prompt("New Student Detected\nEnter Student Name");

        if (name === null || name === "") {

            alert("Student Name Required");

            return;

        }

        // SAVE NEW STUDENT

        students.push({

            roll: rollNo,
            name: name

        });

        localStorage.setItem(
            "students",
            JSON.stringify(students)
        );

    }




    // ATTENDANCE DATA

    let attendanceData =
        JSON.parse(localStorage.getItem("attendance")) || [];

    attendanceData.push({

        roll: rollNo,
        name: name,
        className: className,
        section: section,
        status: status,
        date: new Date().toLocaleString()

    });

    localStorage.setItem(
        "attendance",
        JSON.stringify(attendanceData)
    );

    loadTable();

    // CLEAR INPUTS

    document.getElementById("rollNo").value = "";
    document.getElementById("name").value = "";
    document.getElementById("className").value = "";
    document.getElementById("section").value = "";

}




// LOAD TABLE

function loadTable() {

    let attendanceData =
        JSON.parse(localStorage.getItem("attendance")) || [];

    document.getElementById("tableData").innerHTML = "";

    attendanceData.forEach(function (student) {

        addRow(

            student.roll,
            student.name,
            student.className,
            student.section,
            student.status,
            student.date

        );

    });

}




// ADD ROW

function addRow(

    roll,
    name,
    className,
    section,
    status,
    date

) {

    let table =
        document.getElementById("tableData");

    let row =
        table.insertRow();

    row.insertCell(0).innerHTML = roll;

    row.insertCell(1).innerHTML = name;

    row.insertCell(2).innerHTML = className;

    row.insertCell(3).innerHTML = section;

    row.insertCell(4).innerHTML = status;

    row.insertCell(5).innerHTML = date;

    row.insertCell(6).innerHTML =

        `<button class="delete-btn"
        onclick="deleteRow(this)">
        Delete
        </button>`;

}




// DELETE ROW

function deleteRow(button) {

    let row =
        button.parentNode.parentNode;

    row.remove();

}




// LOGOUT

function logout() {

    localStorage.removeItem("loggedIn");

    window.location.href = "login.html";

}