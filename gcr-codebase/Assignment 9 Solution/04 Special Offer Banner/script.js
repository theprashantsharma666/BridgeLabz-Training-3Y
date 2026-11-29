$(document).ready(function() {
    $(".hide").click(function() {
        $(this).closest(".banner").hide();
    });

    $("#show").click(function() {
        $(".banner").show();
    });

    $("#slideUp").click(function() {
        $(".banner").slideUp();
    });

    $("#slideDown").click(function() {
        $(".banner").slideDown();
    });

    $("#fadeOut").click(function() {
        $(".banner").fadeOut();
    });

    $("#fadeIn").click(function() {
        $(".banner").fadeIn();
    });

    let currentBanner = 0;

    $(".banner").hide();
    $(".banner").eq(currentBanner).fadeIn();

    setInterval(function() {
        $(".banner").eq(currentBanner).fadeOut(500, function() {
            currentBanner = (currentBanner + 1) % $(".banner").length;
            $(".banner").eq(currentBanner).fadeIn(500);
        });
    }, 5000);
});