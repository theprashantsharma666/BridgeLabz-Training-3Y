jq1(document).ready(function() {
    let currentSlide = 0;
    let slides = jq1(".slide");

    function showSlide(index) {
        slides.hide();
        slides.eq(index).show();

        jq1("#carouselWidget").addClass("active");
        jq1("#modalWidget, #tooltipWidget").removeClass("active");
    }

    jq1("#next").click(function() {
        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        showSlide(currentSlide);
    });

    jq1("#previous").click(function() {
        currentSlide--;

        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }

        showSlide(currentSlide);
    });

    setInterval(function() {
        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        showSlide(currentSlide);
    }, 3000);
});

jq2(document).ready(function() {
    jq2("#showModal").click(function() {
        jq2("#modal").fadeIn();
        jq2("#modalWidget").addClass("active");
        jq2("#carouselWidget, #tooltipWidget").removeClass("active");
    });

    jq2("#closeModal").click(function() {
        jq2("#modal").fadeOut();
        jq2("#modalWidget").removeClass("active");
    });

    jq2(".tooltip").hover(
        function() {
            jq2(this).css("background-color", "yellow");
        },
        function() {
            jq2(this).css("background-color", "white");
        }
    );

    jq2("#tooltipWidget").click(function() {
        jq2(this).addClass("active");
        jq2("#carouselWidget, #modalWidget").removeClass("active");
    });
});