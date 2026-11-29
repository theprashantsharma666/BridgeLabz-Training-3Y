$(document).ready(function() {
    $(".product").click(function() {
        $(this).toggleClass("highlight");

        if ($(this).attr("data-stock") === "no") {
            alert("Sorry, this product is out of stock!");
        }
    });

    $(".product").hover(
        function() {
            $(this).find(".product-details").show();
        },
        function() {
            $(this).find(".product-details").hide();
        }
    );

    $(".favorite").click(function(event) {
        event.stopPropagation();
        $(this).toggleClass("selected");
    });

    $('[data-discount="yes"]').css("color", "green");
});