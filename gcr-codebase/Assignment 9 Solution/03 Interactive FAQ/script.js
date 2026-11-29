$(document).ready(function() {
    $(".faq-question").click(function() {
        $(this).next(".faq-answer").slideToggle();
    });

    $(".faq-question").hover(
        function() {
            $(this).css("color", "blue");
        },
        function() {
            $(this).css("color", "black");
        }
    );

    $(".faq-question").dblclick(function() {
        $(".faq-answer").slideUp();
    });

    $("input").focus(function() {
        $(this).closest(".faq-item").css("background-color", "lightyellow");
    });

    $("input").blur(function() {
        $(this).closest(".faq-item").css("background-color", "white");
    });
});