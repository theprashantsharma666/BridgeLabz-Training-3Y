document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim().toLowerCase();
    let message = document.getElementById("message");

    message.textContent = "Checking email...";
    message.style.color = "blue";

    axios.get("http://localhost:3006/users", {
        params: {
            email: email
        }
    })
    .then(function(response) {
        if (response.data.length > 0) {
            message.textContent = "Email already registered.";
            message.style.color = "red";
        } else {
            return axios.post("http://localhost:3006/users", {
                name: name,
                email: email
            })
            .then(function() {
                message.textContent = "Registration Successful!";
                message.style.color = "green";
                document.getElementById("registrationForm").reset();
            });
        }
    })
    .catch(function() {
        message.textContent = "Something went wrong. Please try again.";
        message.style.color = "red";
    });
});