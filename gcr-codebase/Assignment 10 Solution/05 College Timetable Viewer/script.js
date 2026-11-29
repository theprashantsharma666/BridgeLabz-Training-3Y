document.getElementById("day").addEventListener("change", loadTimetable);

function loadTimetable() {
    let day = document.getElementById("day").value;
    let timetable = document.getElementById("timetable");
    let message = document.getElementById("message");

    timetable.innerHTML = "Loading...";
    message.textContent = "";

    fetch("http://localhost:3005/timetable?day=" + day)
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Unable to load timetable");
            }
            return response.json();
        })
        .then(function(classes) {
            timetable.innerHTML = "";

            if (classes.length === 0) {
                message.textContent = "No classes today.";
            } else {
                classes.forEach(function(item) {
                    let div = document.createElement("div");
                    div.className = "class";

                    div.innerHTML = `
                        <h3>${item.subject}</h3>
                        <p>Faculty: ${item.faculty}</p>
                        <p>Time: ${item.time}</p>
                    `;

                    timetable.appendChild(div);
                });
            }
        })
        .catch(function(error) {
            timetable.innerHTML = "";
            message.textContent = "Unable to load timetable.";
        });
}

loadTimetable();