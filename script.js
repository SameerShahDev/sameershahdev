/* Sameer Shah · Portfolio
   Small, dependency-free enhancements. Everything degrades gracefully. */

(function () {
    "use strict";

    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ----- Header state ----- */
    var header = document.getElementById("site-header");
    var onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    /* ----- Mobile menu ----- */
    var toggle = document.getElementById("menu-toggle");
    var menu = document.getElementById("mobile-menu");

    var setMenu = function (open) {
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        document.body.classList.toggle("menu-open", open);

        if (open) {
            menu.hidden = false;
            requestAnimationFrame(function () {
                menu.classList.add("is-open");
            });
        } else {
            menu.classList.remove("is-open");
            window.setTimeout(function () {
                menu.hidden = true;
            }, reducedMotion ? 0 : 300);
        }
    };

    toggle.addEventListener("click", function () {
        setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            setMenu(false);
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
            setMenu(false);
            toggle.focus();
        }
    });

    /* ----- Reveal on scroll ----- */
    var revealItems = document.querySelectorAll(".reveal");

    if (reducedMotion || !("IntersectionObserver" in window)) {
        revealItems.forEach(function (el) {
            el.classList.add("is-in");
        });
    } else {
        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-in");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
        );

        revealItems.forEach(function (el) {
            observer.observe(el);
        });
    }

    /* ----- Age, from a fixed birth date ----- */
    var birthDate = new Date(2014, 5, 19); // 19 June 2014
    var ageEl = document.getElementById("age");

    if (ageEl) {
        var now = new Date();
        var age = now.getFullYear() - birthDate.getFullYear();
        var monthDiff = now.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birthDate.getDate())) {
            age -= 1;
        }

        ageEl.textContent = String(age);
    }

    /* ----- Copyright year ----- */
    var yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
})();
