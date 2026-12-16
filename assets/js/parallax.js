// ==========================================
// Section Parallax Background Script (Picsum)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const bgImg = document.getElementById("parallaxBg");
    if (bgImg) {
        // Generates a random Picsum ID between 10 and 100 on every page load
        const randomId = Math.floor(Math.random() * 90) + 10;
        bgImg.src = `https://picsum.photos/id/${randomId}/1920/1080`;
    }

    const parallaxLayers = document.querySelectorAll("[data-scroll-parallax]");
    if (parallaxLayers.length === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let updateScheduled = false;
    const updateParallax = () => {
        if (updateScheduled) return;
        updateScheduled = true;

        window.requestAnimationFrame(() => {
            parallaxLayers.forEach((layer) => {
                if (!(layer instanceof HTMLElement) || !(layer.parentElement instanceof HTMLElement)) return;
                const offset = Math.round(-layer.parentElement.getBoundingClientRect().top * 0.18);
                layer.style.transform = `translate3d(0, ${offset}px, 0)`;
            });
            updateScheduled = false;
        });
    };

    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);
    updateParallax();
});
