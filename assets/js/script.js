// Mobile Journey Animation

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".journey-card");

    if (!cards.length) return;

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.2
    });

    cards.forEach(card => observer.observe(card));

});

const menuButton = document.getElementById("mobileMenuButton");
const mobileMenu = document.getElementById("mobileMenu");

menuButton.addEventListener("click", () => {
    const isClosed = mobileMenu.classList.contains("hidden");

    mobileMenu.classList.toggle("hidden");

    menuButton.setAttribute("aria-expanded", isClosed);
    menuButton.setAttribute(
        "aria-label",
        isClosed ? "Close navigation menu" : "Open navigation menu"
    );
});

// Close menu after clicking a navigation link
mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
    });
});

/* ==========================================
   DESKTOP JOURNEY INTERACTION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const journeyItems = document.querySelectorAll(".journey-item");
    const journeyTitle = document.getElementById("journeyTitle");
    const journeyDescription = document.getElementById("journeyDescription");
    const journeyContent = document.getElementById("journeyContent");

    if (!journeyItems.length || !journeyTitle || !journeyDescription) return;

    journeyItems.forEach((item, index) => {

        item.addEventListener("click", () => {

            journeyItems.forEach(element => {
                element.classList.remove("active");
            });

            item.classList.add("active");

            if (journeyContent) {
                journeyContent.style.opacity = "0";
            }

            setTimeout(() => {

                journeyTitle.textContent = item.dataset.title;
                journeyDescription.textContent = item.dataset.description;

                const stage = document.getElementById("journeyStage");

                if (stage) {
                    stage.textContent = item.querySelector("h4").textContent.toUpperCase();
                }

                if (journeyContent) {
                    journeyContent.style.opacity = "1";
                }

            }, 200);

        });

    });

});

