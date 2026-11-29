$(document).ready(function() {
    $(".manager").click(function() {
        $(this).next(".team-members").children(".employee").toggleClass("highlight");
    });

    $(".employee").hover(
        function() {
            $(this).children(".employee-name").next(".contact").show();
        },
        function() {
            $(this).children(".employee-name").next(".contact").hide();
        }
    );

    $(".department h2").click(function() {
        $(this).parent().children(".team-members").children(".employee").css("background-color", "lightblue");
    });

    $("#randomEmployee").click(function() {
        $(".employee").removeClass("highlight");
        let employees = $(".employee");
        let randomNumber = Math.floor(Math.random() * employees.length);
        let selectedEmployee = employees.eq(randomNumber);
        selectedEmployee.siblings(".employee").addClass("highlight");
    });

    $(".collapse").click(function() {
        $(this).parent().find(".team-members").toggle();
    });
});