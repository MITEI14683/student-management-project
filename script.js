function addStudent() {

    let name = document.getElementById("name").value;

    let marks = document.getElementById("marks").value;

    if (name === "" || marks === "") {
        alert("Please fill all fields");
        return;
    }

    if (Number(marks) < 0 || Number(marks) > 100) {
        alert("Marks must be between 0 and 100");
        return;
    }

    let table = document.getElementById("studentList");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;

    row.insertCell(1).innerHTML = marks;

    row.insertCell(2).innerHTML =
        '<button onclick="this.parentElement.parentElement.remove()">Delete</button>';

    document.getElementById("name").value = "";

    document.getElementById("marks").value = "";
}