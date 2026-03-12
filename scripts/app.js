// scripts/app.js
// Requires jQuery 3.x (we'll include CDN in each page)

$(document).ready(function () {
    const page = $("body").data("page");

    // Common effects on all pages
    initCommonEffects();

    if (page === "home") {
        initHomePage();
    } else if (page === "menu") {
        initMenuPage();
    } else if (page === "signup") {
        initSignupPage();
    } else if (page === "login") {
        initLoginPage();
    } else if (page === "table") {
        initTablePage();
    }
});

// ---------- COMMON FOR ALL PAGES ----------
function initCommonEffects() {
    // jQuery selectors + effects
    $(".navbar").hide().slideDown(600);

    // Smooth hover glow on nav links using jQuery events
    $(".nav-links a").hover(
        function () {
            $(this).stop().animate({ opacity: 0.7 }, 150);
        },
        function () {
            $(this).stop().animate({ opacity: 1 }, 150);
        }
    );

    // Scroll to top when logo clicked (without changing href)
    $(".logo").on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, 500);
    });
}

// ---------- HOME PAGE (index.html) ----------
function initHomePage() {
    // Fade-in hero and cards
    $(".hero, .food-section").hide().fadeIn(800);

    // Load hero content from XML via AJAX (XML + AJAX + jQuery DOM manipulation)
    $.ajax({
        url: "data/offer.xml",
        method: "GET",
        dataType: "xml",
        success: function (xml) {
            const $offer = $(xml).find("offer").first();
            const headline = $offer.find("headline").text();
            const subtext = $offer.find("subtext").text();

            // Update hero text (no layout change)
            $(".hero-text h1").html(headline);
            $(".hero-text p").text(subtext);
        },
        error: function () {
            // If XML fails to load, keep your original static text
        }
    });

    // jQuery event + effect on "Order Now" button
    $(".hero-text input[type='button']").on("click", function () {
        // Little button feedback
        $(this)
            .stop()
            .animate({ width: "210px" }, 100)
            .animate({ width: "200px" }, 100);
    });

    // Hover zoom on home food cards using jQuery
    $(".food-card").hover(
        function () {
            $(this).stop().animate({ marginTop: "-5px" }, 200);
        },
        function () {
            $(this).stop().animate({ marginTop: "0px" }, 200);
        }
    );
}

// ---------- MENU PAGE (menu.html) ----------
function initMenuPage() {
    // Slide down title
    $(".mn-txt").hide().slideDown(500);

    // Fade in container
    $(".menu-container").hide().fadeIn(700);

    // Load menu items from JSON (JSON + AJAX + DOM manipulation)
    $.getJSON("data/menu-data.json", function (items) {
        const $container = $(".menu-container");
        $container.empty(); // Replace static HTML with dynamic items

        // items is an array of JSON objects
        $.each(items, function (index, item) {
            const card = `
                <div class="menu-item">
                    <img src="${item.image}" alt="${item.alt}">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <h3 class="rps">${item.price}</h3>
                    <input type="button" value="Order Now">
                </div>
            `;
            $container.append(card);
        });

        // jQuery effect on dynamically created cards
        $(".menu-item").hover(
            function () {
                $(this).stop().animate({ marginTop: "-5px" }, 200);
            },
            function () {
                $(this).stop().animate({ marginTop: "0px" }, 200);
            }
        );
    }).fail(function () {
        // If JSON fails, keep original static HTML (already in page)
        // Do nothing here so the user still sees your existing cards
    });
}

// ---------- SIGNUP PAGE ----------
function initSignupPage() {
    // Highlight container on load
    $(".container").hide().fadeIn(400);

    // jQuery selectors + events on signup inputs
    $(".container input").on("focus", function () {
        $(this).stop().animate({ borderBottomWidth: "4px" }, 150);
    }).on("blur", function () {
        $(this).stop().animate({ borderBottomWidth: "2px" }, 150);
    });

    // Wrap existing signup() with a little UI effect
    $("#signupBtn").on("click", function () {
        // Use existing validation logic
        const beforeAlertHeight = $(".container").height();

        // Slight shake effect after validation is attempted
        // (independent of success/failure; validations still via alerts)
        $(".container").animate({ left: "-5px" }, 50)
            .animate({ left: "5px" }, 50)
            .animate({ left: "0px" }, 50);

        // Call your original function (defined inline in signup.html)
        signup();
    });
}

// ---------- LOGIN PAGE ----------
function initLoginPage() {
    $(".container").hide().fadeIn(400);

    $(".container input").on("focus", function () {
        $(this).stop().animate({ borderBottomWidth: "4px" }, 150);
    }).on("blur", function () {
        $(this).stop().animate({ borderBottomWidth: "2px" }, 150);
    });

    $("#loginBtn").on("click", function () {
        $(".container").fadeOut(100).fadeIn(200);
        login(); // call existing validation
    });
}

// ---------- TABLE BOOKING PAGE ----------
function initTablePage() {
    $(".container").hide().slideDown(400);

    $(".container input").on("focus", function () {
        $(this).stop().animate({ borderBottomWidth: "4px" }, 150);
    }).on("blur", function () {
        $(this).stop().animate({ borderBottomWidth: "2px" }, 150);
    });

    $("#bookBtn").on("click", function () {
        // Pulsate effect before running validation
        $(".container").animate({ opacity: 0.9 }, 100)
            .animate({ opacity: 1 }, 100);

        bookTable(); // call existing validation
    });
}