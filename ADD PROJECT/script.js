const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const times = [
    "09:00 - 10:00",
    "10:00 - 11:00",
    "11:00 - 12:00",
    "12:00 - 13:00",
    "14:00 - 15:00"
];

function loadTable() {
    let t = document.getElementById("table");
    t.innerHTML = "";

    // First row (empty cell + days)
    t.innerHTML += `<div></div>`;
    days.forEach(d => t.innerHTML += `<div class="header">${d}</div>`);

    // Fill timetable
    times.forEach(time => {
        t.innerHTML += `<div class="time">${time}</div>`;
        days.forEach(day => {
            t.innerHTML += `<div class="cell" id="${day}-${time}"></div>`;
        });
    });
}

function openForm() {
    document.getElementById("formBox").style.display = "block";
}

function closeForm() {
    document.getElementById("formBox").style.display = "none";
}

function addItem() {
    let subject = document.getElementById("sub").value;
    let day = document.getElementById("day").value;
    let time = document.getElementById("time").value;

    if (!subject) return alert("Enter subject!");

    let cell = document.getElementById(`${day}-${time}`);
    cell.innerHTML = subject;

    closeForm();
    document.getElementById("sub").value = "";
}

// Load on start
loadTable();
