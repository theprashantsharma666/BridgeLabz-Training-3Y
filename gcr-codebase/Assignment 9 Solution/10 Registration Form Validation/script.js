$(document).ready(function() {
    let registeredEmails = ["student@example.com", "admin@example.com"];

    $("#registrationForm").submit(function(event) {
        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let password = $("#password").val();

        let valid = true;

        $("input").css("border", "1px solid black");

        $("#message").text("");

        if (name === "") {
            $("#name").css("border", "2px solid red");
            valid = false;
        }

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email) || registeredEmails.includes(email.toLowerCase())) {
            $("#email").css("border", "2px solid red");
            valid = false;
        }

        if (password.length < 8) {
            $("#password").css("border", "2px solid red");
            valid = false;
        }

        if (valid) {
            $("#message").text("Registration Successful!");
            $("#message").css("color", "green");
            registeredEmails.push(email.toLowerCase());
            $("#registrationForm")[0].reset();
        } else {
            $("#message").text("Please enter valid details.");
            $("#message").css("color", "red");
        }
    });
});