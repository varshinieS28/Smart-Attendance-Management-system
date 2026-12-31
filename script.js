let students = [];

function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    if (name === "" || roll === "") {
        alert("Please enter all details");
        return;
    }

    if (students.some(s => s.roll === roll)) {
        alert("Roll number already exists");
        return;
    }

    students.push({
        name: name,
        roll: roll,
        present: 0,
        absent: 0
    });

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";

    displayStudents();
}

function markAttendance(index, status) {
    if (status === "present") {
        students[index].present++;
    } else {
        students[index].absent++;
    }

    displayStudents();
}

function displayStudents() {
    let output = "";

    students.forEach((student, index) => {

        let total = student.present + student.absent;

        let percentage = total === 0
            ? 0
            : (student.present / total) * 100;

        output += `
        <tr>
            <td>${student.roll}</td>
            <td>${student.name}</td>
            <td>
                ${student.present}
                <button onclick="markAttendance(${index}, 'present')">
                    Present
                </button>
            </td>
            <td>
                ${student.absent}
                <button onclick="markAttendance(${index}, 'absent')">
                    Absent
                </button>
            </td>
            <td>${percentage.toFixed(1)}%</td>
        </tr>`;
    });

    document.getElementById("studentList").innerHTML = output;
}