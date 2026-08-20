document.addEventListener("DOMContentLoaded", function () {

    /* =========================================
       PROJECT LINKS
    ========================================= */

    const projectLinks =
        document.querySelectorAll(".project-link");

    const codeCard =
        document.querySelector(".code-card");


    projectLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            if (link.getAttribute("href") === "#") {

                event.preventDefault();

                alert(
                    "This project page will be available soon."
                );

            }

        });

    });


    /* =========================================
       MOBILE MENU
    ========================================= */

    const menuToggle =
        document.querySelector(".menu-toggle");

    const mobileMenu =
        document.querySelector(".mobile-menu");


    function closeMobileMenu() {

        if (!menuToggle || !mobileMenu) {
            return;
        }

        menuToggle.classList.remove("active");

        mobileMenu.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        // Mark the mobile menu as hidden for assistive technologies
        mobileMenu.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        // Return focus to the menu toggle for keyboard users
        menuToggle.focus();

    }


    function openMobileMenu() {

        if (!menuToggle || !mobileMenu) {
            return;
        }

        menuToggle.classList.add("active");

        mobileMenu.classList.add("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

        // Mark the mobile menu as visible for assistive technologies
        mobileMenu.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        // Move focus to the first link in the mobile menu for keyboard users
        const firstLink = mobileMenu.querySelector("a");
        if (firstLink) {
            firstLink.focus();
        }

    }


    if (menuToggle && mobileMenu) {

        menuToggle.addEventListener(
            "click",
            function () {

                const isOpen =
                    menuToggle.classList.contains("active");


                if (isOpen) {

                    closeMobileMenu();

                } else {

                    openMobileMenu();

                }

            }
        );


        /* Close menu when clicking a link */

        const mobileLinks =
            mobileMenu.querySelectorAll("a");


        mobileLinks.forEach(function (link) {

            link.addEventListener(
                "click",
                function () {

                    closeMobileMenu();

                }
            );

        });


        /* Close menu with Escape */

        document.addEventListener(
            "keydown",
            function (event) {

                if (event.key === "Escape") {

                    closeMobileMenu();

                }

            }
        );

    }


    /* =========================================
       MOUSE PARALLAX EFFECT
    ========================================= */

    const prefersReducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


    if (!prefersReducedMotion) {

        document.addEventListener(
            "mousemove",
            function (event) {

                if (!codeCard) {
                    return;
                }


                const x =
                    (window.innerWidth / 2 - event.clientX) / 50;


                const y =
                    (window.innerHeight / 2 - event.clientY) / 50;


                codeCard.style.transform =
                    `rotate(2deg) translate(${x}px, ${y}px)`;

            }
        );

    }


    /* =========================================
       RESET CARD POSITION
    ========================================= */

    document.addEventListener(
        "mouseleave",
        function () {

            if (!codeCard) {
                return;
            }

            codeCard.style.transform =
                "rotate(2deg) translate(0, 0)";

        }
    );

});