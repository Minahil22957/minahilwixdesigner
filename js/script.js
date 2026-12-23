
/* =====================================
   MINAHILWIXDESIGNER
   WEBSITE INTERACTIONS
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            menuToggle.textContent = isOpen ? "✕" : "☰";

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        // CLOSE MENU AFTER CLICKING A NAVIGATION LINK
        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            });

        });

    }


    // CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
    document.addEventListener("click", function (event) {

        if (
            navLinks &&
            menuToggle &&
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";

        }

    });


    // FAQ: CLOSE OTHER QUESTIONS WHEN ONE IS OPEN
    const faqItems = document.querySelectorAll(".faq-list details");

    faqItems.forEach(function (item) {

        item.addEventListener("toggle", function () {

            if (item.open) {

                faqItems.forEach(function (otherItem) {

                    if (otherItem !== item) {
                        otherItem.open = false;
                    }

                });

            }

        });

    });


    // FOOTER CURRENT YEAR
    const footerYear = document.querySelector(".footer-bottom p");

    if (footerYear) {
        footerYear.textContent =
            "© " + new Date().getFullYear() +
            " minahilwixdesigner. All rights reserved.";
    }


    // SMOOTH REVEAL ANIMATION
    const revealElements = document.querySelectorAll(
        ".service-card, .work-card, .process-card, .why-item"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    }

});
