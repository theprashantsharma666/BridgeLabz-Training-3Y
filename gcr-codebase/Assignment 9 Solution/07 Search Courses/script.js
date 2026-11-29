$(document).ready(function() {
    $("#search").keyup(function() {
        let searchText = $(this).val().toLowerCase();
        let count = 0;

        $(".course").each(function() {
            let courseText = $(this).text().toLowerCase();

            $(this).find("h3, p").css("background-color", "");

            if (courseText.includes(searchText)) {
                $(this).show();
                count++;

                if (searchText !== "") {
                    $(this).find("h3, p").each(function() {
                        if ($(this).text().toLowerCase().includes(searchText)) {
                            $(this).css("background-color", "yellow");
                        }
                    });
                }
            } else {
                $(this).hide();
            }
        });

        $("#count").text("Matching Courses: " + count);
    });

    $("#clear").click(function() {
        $("#search").val("");
        $(".course").show();
        $(".course h3, .course p").css("background-color", "");
        $("#count").text("Total Courses: " + $(".course").length);
    });
});