// ==========================================
// Gallery image drawer
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const electricalProjectItems = [
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(2).jpg", category: "Lighting & fixtures", title: "Decorative pendant lighting", caption: "Finished pendant lights in a residential interior." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(11).jpg", category: "Lighting & fixtures", title: "Ceiling light installation", caption: "An electrician fitting a ceiling light." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(12).jpg", category: "Lighting & fixtures", title: "Lighting project team", caption: "TNSE team members at an interior lighting project." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(13).jpg", category: "Lighting & fixtures", title: "Chandelier installation", caption: "A technician assembling a decorative ceiling light." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(15).jpg", category: "Lighting & fixtures", title: "Ceiling fixture fitting", caption: "An electrician installing a ceiling fixture." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(19).jpg", category: "Lighting & fixtures", title: "Feature light fitting", caption: "A technician fitting a decorative light." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(25).jpg", category: "Lighting & fixtures", title: "Finished ceiling lighting", caption: "Completed ceiling lighting in an interior." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(28).jpg", category: "Lighting & fixtures", title: "Interior lighting project", caption: "Interior ceiling and lighting work." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(29).jpg", category: "Lighting & fixtures", title: "Cove lighting", caption: "Ceiling with installed cove and feature lighting." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(30).jpg", category: "Lighting & fixtures", title: "Ceiling lighting completion", caption: "Finished ceiling lighting and interior details." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(3).jpg", category: "Backup power & distribution", title: "Inverter and distribution board", caption: "Wall-mounted inverter, battery and distribution equipment." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(14).jpg", category: "Backup power & distribution", title: "Backup power equipment", caption: "Installed inverter and battery system." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(16).jpg", category: "Backup power & distribution", title: "Backup system inspection", caption: "A technician checking an inverter and battery system." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(17).jpg", category: "Backup power & distribution", title: "Inverter system installation", caption: "Technician working beside installed power equipment." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(26).jpg", category: "Backup power & distribution", title: "Inverter and battery system", caption: "Installed backup power equipment." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(27).jpg", category: "Backup power & distribution", title: "Power system connection", caption: "Inverter and distribution components mounted on site." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(6).jpg", category: "Gate automation", title: "Gate motor installation", caption: "Technician working on an automated gate motor." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(7).jpg", category: "Gate automation", title: "Gate motor servicing", caption: "Close-up of work on a gate motor system." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(8).jpg", category: "Gate automation", title: "Gate control work", caption: "Technician working with gate automation equipment." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(1).jpg", category: "Cabling & site work", title: "Exterior project access", caption: "On-site work at an exterior building." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(4).jpg", category: "Cabling & site work", title: "Interior installation preparation", caption: "Technician preparing an interior work area." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(5).jpg", category: "Cabling & site work", title: "Outdoor field work", caption: "Project site work with safety equipment." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(9).jpg", category: "Cabling & site work", title: "Outdoor cable work", caption: "Technician preparing cable at an outdoor site." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(10).jpg", category: "Cabling & site work", title: "Cable preparation", caption: "Cable preparation during an on-site project." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(18).jpg", category: "Cabling & site work", title: "Ceiling installation preparation", caption: "Technician preparing an interior ceiling installation." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(20).jpg", category: "Cabling & site work", title: "Exterior work at height", caption: "Technician working at an exterior building." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(21).jpg", category: "Cabling & site work", title: "Exterior installation work", caption: "Elevated access for exterior project work." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(22).jpg", category: "Cabling & site work", title: "Elevated pole site work", caption: "Work platform set up beside an outdoor pole." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(23).jpg", category: "Cabling & site work", title: "Wall preparation", caption: "Wall preparation during an interior project." },
        { src: "https://www.tnse.co.za/assets/images/projects/electrical/tnse%20(24).jpg", category: "Cabling & site work", title: "Interior wall installation", caption: "Technician working on an interior wall." }
    ];
    const solarProjectItems = [
        { src: "https://www.tnse.co.za/assets/images/solar/installations/tnse%20(3).jpg", category: "Inverters & battery storage", title: "Solar inverter and battery installation", caption: "Hybrid solar inverter, battery storage and protective distribution equipment." },
        { src: "https://www.tnse.co.za/assets/images/solar/installations/tnse%20(16).jpg", category: "Inverters & battery storage", title: "Solar backup system inspection", caption: "Technician checking installed inverter, battery and protection equipment." },
        { src: "https://www.tnse.co.za/assets/images/solar/installations/tnse%20(26).jpg", category: "Inverters & battery storage", title: "Hybrid inverter and storage system", caption: "Installed solar inverter, battery storage and distribution components." }
    ];
    const imageSources = [
    "https://www.tnse.co.za/assets/images/gallery/tnse (1).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (2).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (3).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (4).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (5).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (6).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (7).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (8).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (9).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (10).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (11).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (12).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (13).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (14).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (15).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (16).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (17).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (18).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (19).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (20).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (21).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (22).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (23).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (24).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (25).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (26).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (27).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (28).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (29).jpg",
    "https://www.tnse.co.za/assets/images/gallery/tnse (30).jpg"
];
    const electricalProjectGallery = document.querySelector("#electricalProjectGallery");
    const solarProjectGallery = document.querySelector("#solarProjectGallery");
    const projectGallery = electricalProjectGallery || solarProjectGallery;
    const projectGalleryFilters = document.querySelector("#electricalGalleryFilters, #solarGalleryFilters");
    const drawer = document.querySelector("#imageDrawerModal");
    const galleryCatalog = drawer?.dataset.galleryCatalog;
    const galleryItems = solarProjectGallery || galleryCatalog === "solar"
        ? solarProjectItems
        : electricalProjectGallery || galleryCatalog === "electrical"
            ? electricalProjectItems
            : imageSources.map((src, index) => ({
        src,
        title: `Gallery Project ${index + 1}`,
        caption: `High-standard electrical installation project capture #${index + 1}.`
    }));
    window.galleryItems = galleryItems;

    const drawerCategoryFilters = document.querySelector("#drawerCategoryFilters");
    const drawerContent = document.querySelector("#imageDrawerModalContent");
    const mainImage = document.querySelector("#drawerMainImage");
    const drawerTitle = document.querySelector("#drawerImageTitle");
    const drawerCaption = document.querySelector("#drawerImageCaption");
    const counter = document.querySelector("#drawerImageCounter");
    const thumbnailGrid = document.querySelector("#drawerThumbnailGrid");
    const closeButton = document.querySelector("#drawer-close");
    const backdrop = document.querySelector("#drawer-backdrop");
    const previousButton = document.querySelector("#drawer-previous");
    const nextButton = document.querySelector("#drawer-next");
    const fullscreenButton = document.querySelector("#drawer-fullscreen");

    if (
        !(drawer instanceof HTMLDivElement) ||
        !(drawerContent instanceof HTMLElement) ||
        !(mainImage instanceof HTMLImageElement) ||
        !(drawerTitle instanceof HTMLHeadingElement) ||
        !(drawerCaption instanceof HTMLParagraphElement) ||
        !(counter instanceof HTMLDivElement) ||
        !(thumbnailGrid instanceof HTMLDivElement) ||
        !(closeButton instanceof HTMLButtonElement) ||
        !(backdrop instanceof HTMLButtonElement) ||
        !(previousButton instanceof HTMLButtonElement) ||
        !(nextButton instanceof HTMLButtonElement) ||
        !(fullscreenButton instanceof HTMLButtonElement)
    ) {
        throw new Error("Gallery image drawer markup is missing.");
    }

    const reportImageError = (src) => {
        console.error(`Gallery image failed to load: ${src}`);
    };

    const allProjectsLabel = "All projects";
    const galleryCategories = [...new Set(galleryItems.map((item) => item.category).filter(Boolean))];
    const filterButtonClass = "rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400";
    const updateFilterButton = (button, isSelected) => {
        button.setAttribute("aria-pressed", String(isSelected));
        button.className = `${filterButtonClass} ${
            isSelected
                ? "border-amber-400 bg-amber-400 text-slate-950"
                : "border-slate-300 bg-white text-slate-700 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        }`;
    };

    const createCategoryFilters = (container, selectedCategory, onSelect) => {
        container.replaceChildren();
        [allProjectsLabel, ...galleryCategories].forEach((category) => {
            const button = document.createElement("button");
            button.type = "button";
            const count = category === allProjectsLabel
                ? galleryItems.length
                : galleryItems.filter((item) => item.category === category).length;
            button.textContent = `${category} (${count})`;
            button.dataset.galleryCategory = category;
            updateFilterButton(button, category === selectedCategory);
            button.addEventListener("click", () => onSelect(category));
            container.append(button);
        });
    };

    if (projectGallery) {
        if (!(projectGallery instanceof HTMLDivElement) || !(projectGalleryFilters instanceof HTMLDivElement)) {
            throw new Error("Project gallery markup is incomplete.");
        }

        let activeSectionCategory = allProjectsLabel;

        const renderProjectCards = () => {
            projectGallery.replaceChildren();
            galleryItems.forEach((item, index) => {
                if (activeSectionCategory !== allProjectsLabel && item.category !== activeSectionCategory) return;

                const card = document.createElement("button");
                card.type = "button";
                card.className = "group relative h-72 overflow-hidden rounded-3xl bg-slate-800 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400";
                card.setAttribute("aria-label", `Open ${item.title} in the photo drawer`);
                card.addEventListener("click", () => window.openImageDrawer(index));

                const image = document.createElement("img");
                image.className = "absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105";
                image.src = item.src;
                image.alt = item.title;
                image.loading = "lazy";
                image.decoding = "async";
                image.addEventListener("error", () => reportImageError(item.src), { once: true });

                const overlay = document.createElement("div");
                overlay.className = "absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-5 pt-20";

                const category = document.createElement("p");
                category.className = "text-xs font-bold uppercase tracking-widest text-amber-400";
                category.textContent = item.category;

                const title = document.createElement("h3");
                title.className = "mt-2 text-lg font-bold text-white";
                title.textContent = item.title;

                overlay.append(category, title);
                card.append(image, overlay);
                projectGallery.append(card);
            });
        };

        const selectSectionCategory = (category) => {
            activeSectionCategory = category;
            createCategoryFilters(projectGalleryFilters, activeSectionCategory, selectSectionCategory);
            renderProjectCards();
        };

        createCategoryFilters(projectGalleryFilters, activeSectionCategory, selectSectionCategory);
        renderProjectCards();
    }

    galleryItems.forEach((item, index) => {
        const thumbnail = document.createElement("button");
        thumbnail.type = "button";
        const thumbnailSize = thumbnailGrid.classList.contains("flex")
            ? "w-16 shrink-0 sm:w-20 "
            : "";
        thumbnail.className = `${thumbnailSize}aspect-square overflow-hidden rounded-lg border border-slate-700 transition hover:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400`;
        thumbnail.dataset.galleryIndex = String(index);
        thumbnail.dataset.galleryCategory = item.category || allProjectsLabel;
        thumbnail.title = item.category ? `${item.category}: ${item.title}` : item.title;
        thumbnail.setAttribute("aria-label", `Show ${item.title}`);
        thumbnail.setAttribute("aria-pressed", "false");

        const image = document.createElement("img");
        image.className = "size-full object-cover";
        image.src = item.src;
        image.alt = "";
        image.loading = "lazy";
        image.decoding = "async";
        image.addEventListener("error", () => reportImageError(item.src), { once: true });

        thumbnail.append(image);
        thumbnailGrid.append(thumbnail);
    });

    let activeIndex = 0;
    let activeDrawerCategory = allProjectsLabel;
    let lastFocusedElement = null;

    const getVisibleIndexes = () => galleryItems.reduce((indexes, item, index) => {
        if (activeDrawerCategory === allProjectsLabel || item.category === activeDrawerCategory) {
            indexes.push(index);
        }
        return indexes;
    }, []);

    const showImage = (index) => {
        const visibleIndexes = getVisibleIndexes();
        if (visibleIndexes.length === 0) return;

        const normalizedIndex = (index + galleryItems.length) % galleryItems.length;
        activeIndex = visibleIndexes.includes(normalizedIndex) ? normalizedIndex : visibleIndexes[0];
        const item = galleryItems[activeIndex];
        mainImage.src = item.src;
        mainImage.alt = item.title;
        drawerTitle.textContent = item.title;
        drawerCaption.textContent = item.category
            ? `${item.category} · ${item.caption}`
            : item.caption;
        counter.textContent = `${visibleIndexes.indexOf(activeIndex) + 1} / ${visibleIndexes.length}`;

        thumbnailGrid.querySelectorAll("button[data-gallery-index]").forEach((button) => {
            const isSelected = Number(button.dataset.galleryIndex) === activeIndex;
            button.setAttribute("aria-pressed", String(isSelected));
            button.classList.toggle("border-amber-400", isSelected);
            button.classList.toggle("ring-2", isSelected);
            button.classList.toggle("ring-amber-400", isSelected);
        });
    };

    const selectDrawerCategory = (category) => {
        activeDrawerCategory = category === allProjectsLabel || galleryCategories.includes(category)
            ? category
            : allProjectsLabel;

        thumbnailGrid.querySelectorAll("button[data-gallery-index]").forEach((button) => {
            button.hidden = activeDrawerCategory !== allProjectsLabel
                && button.dataset.galleryCategory !== activeDrawerCategory;
        });

        if (drawerCategoryFilters instanceof HTMLDivElement) {
            drawerCategoryFilters.querySelectorAll("button[data-gallery-category]").forEach((button) => {
                updateFilterButton(button, button.dataset.galleryCategory === activeDrawerCategory);
            });
        }

        const visibleIndexes = getVisibleIndexes();
        if (!visibleIndexes.includes(activeIndex) && visibleIndexes.length > 0) {
            showImage(visibleIndexes[0]);
        } else {
            showImage(activeIndex);
        }
    };

    if (drawerCategoryFilters instanceof HTMLDivElement && galleryCategories.length > 0) {
        createCategoryFilters(drawerCategoryFilters, activeDrawerCategory, selectDrawerCategory);
    }

    mainImage.addEventListener("error", () => reportImageError(mainImage.src));

    const closeDrawer = () => {
        if (drawer.classList.contains("hidden")) return;
        drawer.classList.add("opacity-0", "pointer-events-none");
        drawerContent.classList.add("translate-x-full");
        drawer.setAttribute("aria-hidden", "true");
        document.body.classList.remove("overflow-hidden");
        if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
        window.setTimeout(() => {
            if (drawer.getAttribute("aria-hidden") === "true" && drawer.classList.contains("opacity-0")) {
                drawer.classList.add("hidden");
            }
        }, 350);
    };

    window.openImageDrawer = (index = 0, category = galleryItems[index]?.category || allProjectsLabel) => {
        lastFocusedElement = document.activeElement;
        selectDrawerCategory(category);
        showImage(index);
        drawer.classList.remove("hidden", "pointer-events-none");
        drawer.setAttribute("aria-hidden", "false");
        document.body.classList.add("overflow-hidden");
        requestAnimationFrame(() => {
            drawer.classList.remove("opacity-0");
            drawerContent.classList.remove("translate-x-full");
            drawerContent.focus();
        });
    };

    drawer.addEventListener("transitionend", (event) => {
        if (event.target === drawer && drawer.classList.contains("opacity-0")) {
            drawer.classList.add("hidden");
        }
    });

    thumbnailGrid.addEventListener("click", (event) => {
        const button = event.target instanceof Element
            ? event.target.closest("button[data-gallery-index]")
            : null;
        if (button) showImage(Number(button.dataset.galleryIndex));
    });

    document.querySelectorAll("[data-open-all-gallery]").forEach((button) => {
        button.addEventListener("click", () => window.openImageDrawer(0, allProjectsLabel));
    });

    document.querySelectorAll("[data-open-gallery-category]").forEach((button) => {
        const category = button.dataset.openGalleryCategory;
        const index = galleryItems.findIndex((item) => item.category === category);
        if (index < 0) {
            console.error(`Gallery category trigger does not match an available category: ${category}`);
            return;
        }
        button.addEventListener("click", () => window.openImageDrawer(index, category));
    });

    const navigateImages = (direction) => {
        const visibleIndexes = getVisibleIndexes();
        if (visibleIndexes.length === 0) return;
        const currentPosition = visibleIndexes.indexOf(activeIndex);
        const nextPosition = (currentPosition + direction + visibleIndexes.length) % visibleIndexes.length;
        showImage(visibleIndexes[nextPosition]);
    };

    closeButton.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);
    previousButton.addEventListener("click", () => navigateImages(-1));
    nextButton.addEventListener("click", () => navigateImages(1));

    fullscreenButton.addEventListener("click", () => {
        const fullscreenAction = document.fullscreenElement
            ? document.exitFullscreen()
            : drawerContent.requestFullscreen();
        fullscreenAction.catch((error) => {
            console.error("Unable to change gallery fullscreen mode.", error);
        });
    });

    document.addEventListener("keydown", (event) => {
        if (drawer.classList.contains("hidden")) return;
        if (event.key === "Escape") closeDrawer();
        if (event.key === "ArrowLeft") navigateImages(-1);
        if (event.key === "ArrowRight") navigateImages(1);
    });
});










