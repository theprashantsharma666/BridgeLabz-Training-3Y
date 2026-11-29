let employeesDiv = document.getElementById("employees");
let message = document.getElementById("message");

function loadEmployees() {
    let xhr = new XMLHttpRequest();

    xhr.open("GET", "http://localhost:3002/employees", true);

    xhr.onload = function() {
        if (xhr.status === 200) {
            let employees = JSON.parse(xhr.responseText);
            employeesDiv.innerHTML = "";

            employees.forEach(function(employee) {
                let div = document.createElement("div");
                div.className = "employee";
                div.id = "employee-" + employee.id;

                div.innerHTML = `
                    <h3>${employee.name}</h3>
                    <p>Status: <span class="status">${employee.status}</span></p>
                    <button onclick="toggleStatus(${employee.id})">Toggle Status</button>
                `;

                employeesDiv.appendChild(div);
            });
        } else {
            message.textContent = "Unable to load employees.";
        }
    };

    xhr.onerror = function() {
        message.textContent = "Server connection failed.";
    };

    xhr.send();
}

function toggleStatus(id) {
    let div = document.getElementById("employee-" + id);
    let statusText = div.querySelector(".status");
    let oldStatus = statusText.textContent;
    let newStatus = oldStatus === "active" ? "inactive" : "active";

    statusText.textContent = newStatus;
    message.textContent = "";

    let xhr = new XMLHttpRequest();

    xhr.open("PATCH", "http://localhost:3002/employees/" + id, true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function() {
        if (xhr.status < 200 || xhr.status >= 300) {
            statusText.textContent = oldStatus;
            message.textContent = "Failed to update employee status.";
        }
    };

    xhr.onerror = function() {
        statusText.textContent = oldStatus;
        message.textContent = "Server connection failed.";
    };

    xhr.send(JSON.stringify({
        status: newStatus
    }));
}

loadEmployees();