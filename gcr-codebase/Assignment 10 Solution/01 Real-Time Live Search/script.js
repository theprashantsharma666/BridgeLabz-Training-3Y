$(document).ready(function() {
    function searchProducts(value) {
        $("#loading").text("Loading...");
        $("#results").empty();

        $.ajax({
            url: "http://localhost:3005/products",
            type: "GET",
            data: { q: value },
            success: function(products) {
                $("#loading").text("");
                $("#results").empty();

                if (products.length === 0) {
                    $("#results").text("No products found");
                } else {
                    $.each(products, function(index, product) {
                        let card = $("<div>").addClass("product");
                        let image = $("<img>").attr("src", product.image);
                        let name = $("<h3>").text(product.name);
                        let price = $("<p>").text("Price: ₹" + product.price);

                        card.append(image, name, price);
                        $("#results").append(card);
                    });
                }
            },
            error: function() {
                $("#loading").text("Unable to load products.");
            }
        });
    }

    $("#search").keyup(function() {
        let value = $(this).val();
        searchProducts(value);
    });

    searchProducts("");
});