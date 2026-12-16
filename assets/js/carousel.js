document.addEventListener("DOMContentLoaded", () => {
    const carouselImages = [
        "https://www.tnse.co.za/assets/images/hero/tnse (1).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (2).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (3).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (4).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (5).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (6).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (7).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (8).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (9).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (10).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (11).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (12).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (13).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (14).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (15).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (16).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (17).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (18).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (19).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (20).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (21).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (22).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (23).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (24).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (25).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (26).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (27).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (28).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (29).jpg",
        "https://www.tnse.co.za/assets/images/hero/tnse (30).jpg"
    ];

    for (let i = carouselImages.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [carouselImages[i], carouselImages[j]] = [carouselImages[j], carouselImages[i]];
    }

    const main = document.querySelector("main");
    if (!main) return;

    const sections = Array.from(main.querySelectorAll("section"))
        .filter((section) =>
            section.querySelector("h1, h2") &&
            !section.closest('[role="dialog"], [aria-modal="true"]') &&
            section.getAttribute("aria-hidden") !== "true"
        )
        .slice(0, 3);

    if (sections.length === 0 && main.querySelector("h1, h2")) {
        sections.push(main);
    }

    const sectionImages = carouselImages.filter((_, index) => index % 5 === 0);

    const initializeCarousel = (container, images) => {
        if (container.dataset.carouselReady === "true") return;
        container.dataset.carouselReady = "true";

        images.forEach((src, index) => {
            const img = document.createElement("img");
            img.src = src;
            img.alt = "";
            img.className = `absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${index === 0 ? "opacity-100" : "opacity-0"}`;
            container.appendChild(img);
        });

        const slides = container.querySelectorAll("img");
        let currentIndex = 0;

        if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        window.setInterval(() => {
            slides[currentIndex].classList.remove("opacity-100");
            slides[currentIndex].classList.add("opacity-0");
            currentIndex = (currentIndex + 1) % slides.length;
            slides[currentIndex].classList.remove("opacity-0");
            slides[currentIndex].classList.add("opacity-100");
        }, 4500);
    };

    sections.forEach((section) => {
        const existingCarousel = section.querySelector("#heroCarousel");
        if (existingCarousel) {
            existingCarousel.dataset.scrollParallax = "true";
            initializeCarousel(existingCarousel, carouselImages);
            return;
        }

        let container = section.querySelector(":scope > .tnse-parallax-carousel");
        if (!container) {
            const styles = window.getComputedStyle(section);
            if (styles.position === "static") section.style.position = "relative";
            if (styles.overflowX === "visible" && styles.overflowY === "visible") {
                section.style.overflow = "hidden";
            }
            section.style.isolation = "isolate";

            container = document.createElement("div");
            container.className = "tnse-parallax-carousel";
            container.dataset.scrollParallax = "true";
            container.setAttribute("aria-hidden", "true");
            Object.assign(container.style, {
                position: "absolute",
                top: "-12%",
                right: "0",
                bottom: "-12%",
                left: "0",
                zIndex: "-1",
                overflow: "hidden",
                opacity: "0.22",
                pointerEvents: "none",
                willChange: "transform"
            });
            section.prepend(container);
        }
        initializeCarousel(container, sectionImages);
    });
});
