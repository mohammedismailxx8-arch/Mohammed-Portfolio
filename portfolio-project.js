document.addEventListener("DOMContentLoaded", function () {
    const menuToggle =
        document.getElementById("menuToggle");

    const navMenu =
        document.getElementById("navMenu");


    /* =========================================
       MOBILE NAVIGATION
    ========================================= */

    function closeMobileMenu() {

        if (!menuToggle || !navMenu) {
            return;
        }

        navMenu.classList.remove("active");

        document.body.classList.remove("menu-open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    }


    function openMobileMenu() {

        if (!menuToggle || !navMenu) {
            return;
        }

        navMenu.classList.add("active");

        document.body.classList.add("menu-open");

        menuToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

    }


    if (menuToggle && navMenu) {

        menuToggle.addEventListener(
            "click",
            function () {

                const isOpen =
                    navMenu.classList.contains("active");


                if (isOpen) {

                    closeMobileMenu();

                } else {

                    openMobileMenu();

                }

            }
        );


        /* Close menu when clicking a link */

        const navLinks =
            navMenu.querySelectorAll("a");


        navLinks.forEach(function (link) {

            link.addEventListener(
                "click",
                function () {

                    closeMobileMenu();

                }
            );

        });

    }


    /* =========================================
       CLOSE MENU WITH ESCAPE
    ========================================= */

    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {

                closeMobileMenu();

            }

        }
    );


    /* =========================================
       MOUSE MOVEMENT EFFECT
    ========================================= */

    const artCard =
        document.querySelector(".art-main");


    const prefersReducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


    if (artCard && !prefersReducedMotion) {

        document.addEventListener(
            "mousemove",
            function (event) {

                const x =
                    (window.innerWidth / 2 - event.clientX) / 80;


                const y =
                    (window.innerHeight / 2 - event.clientY) / 80;


                artCard.style.transform =
                    `rotate(2deg) translate(${x}px, ${y}px)`;

            }
        );


        document.addEventListener(
            "mouseleave",
            function () {

                artCard.style.transform =
                    "rotate(2deg) translate(0, 0)";

            }
        );

    }


    /* =========================================
       PREVENT EMPTY ANCHOR LINKS
    ========================================= */

    const emptyLinks =
        document.querySelectorAll('a[href="#"]');


    emptyLinks.forEach(function (link) {

        link.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

            }
        );

    });

});
