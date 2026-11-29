$(document).ready(function() {
    let hour = new Date().getHours();

    if (hour < 12) {
        $("#greeting").text("Good Morning!");
    } else if (hour < 17) {
        $("#greeting").text("Good Afternoon!");
    } else {
        $("#greeting").text("Good Evening!");
    }

    $("#changeGreeting").click(function() {
        $("#greeting").text("Believe in yourself and never give up!");
    });

    $("#toggleMessage").click(function() {
        $("#welcomeMessage").toggle();
    });

    $("#greeting").click(function() {
        alert("Welcome to our website!");
    });
});