function loadDashboard() {
    fetch("http://localhost:3004/users")
        .then(response => response.json())
        .then(users => {
            document.getElementById("users").textContent = users.length;
        });

    Promise.all([
        fetch("http://localhost:3004/users"),
        fetch("http://localhost:3004/orders"),
        fetch("http://localhost:3004/products")
    ])
    .then(responses => {
        if (responses.some(response => !response.ok)) {
            throw new Error("API failed");
        }
        return Promise.all(responses.map(response => response.json()));
    })
    .then(data => {
        document.getElementById("users").textContent = data[0].length;
        document.getElementById("orders").textContent = data[1].length;
        document.getElementById("products").textContent = data[2].length;

        document.querySelectorAll(".count").forEach(function(item) {
            item.classList.remove("skeleton");
        });
    })
    .catch(error => {
        document.getElementById("message").textContent = "Some data could not be loaded.";

        document.querySelectorAll(".count").forEach(function(item) {
            item.textContent = "Error";
            item.classList.remove("skeleton");
        });
    });
}

loadDashboard();