document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    /* =========================================
       MOBILE NAVIGATION
    ========================================== */

    function closeMobileMenu() {
        if (!menuToggle || !navMenu) {
            return;
        }

        navMenu.classList.remove("active");
        document.body.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    function openMobileMenu() {
        if (!menuToggle || !navMenu) {
            return;
        }

        navMenu.classList.add("active");
        document.body.classList.add("menu-open");
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");
    }

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navMenu.classList.contains("active");

            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });

        /* Close menu when clicking a navigation link */
        const navLinks = navMenu.querySelectorAll("a");

        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                closeMobileMenu();
            });
        });
    }

    /* =========================================
       ESCAPE KEY
    ========================================== */

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });

    /* =========================================
       REDUCED MOTION
    ========================================== */

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* =========================================
       HERO DASHBOARD MOUSE EFFECT
    ========================================== */

    const visualWindow = document.querySelector(".visual-window");

    if (visualWindow && !prefersReducedMotion) {
        document.addEventListener("mousemove", function (event) {
            const x = (window.innerWidth / 2 - event.clientX) / 90;
            const y = (window.innerHeight / 2 - event.clientY) / 90;

            visualWindow.style.transform =
                `rotate(2deg) translate(${x}px, ${y}px)`;
        });

        document.addEventListener("mouseleave", function () {
            visualWindow.style.transform = "rotate(2deg) translate(0, 0)";
        });
    }

    /* =========================================
       PROJECT CARDS
    ========================================== */

    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach(function (card) {
        card.addEventListener("mouseenter", function () {
            card.style.zIndex = "5";
        });

        card.addEventListener("mouseleave", function () {
            card.style.zIndex = "1";
        });
    });
});
