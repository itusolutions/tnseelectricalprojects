// ==========================================
// Gallery image drawer
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    const createGalleryItem = (directory, number, category, title, caption) => ({
        src: `https://www.tnse.co.za/assets/images/${directory}/tnse%20(${number}).jpg`,
        category,
        title,
        caption
    });

    const projectPhotoGroups = [
        {
            directory: "projects/electrical",
            category: "Distribution boards & wiring",
            title: "Distribution board and wiring",
            caption: "Electrical panels, circuit protection, wall wiring and related installation work.",
            numbers: [1, 11, 13, 16, 17, 18, 19, 32, 42, 50, 57, 62, 78, 88, 89, 90, 91, 95, 101, 102, 103, 104, 105, 106, 107, 108, 112, 115, 116, 117, 123, 126, 145]
        },
        {
            directory: "projects/electrical",
            category: "Interior lighting",
            title: "Lighting installation",
            caption: "Ceiling fixtures, recessed lights, feature lighting and fixture installation work.",
            numbers: [14, 15, 21, 22, 29, 30, 34, 35, 37, 39, 41, 43, 44, 45, 48, 52, 53, 54, 55, 59, 60, 61, 64, 69, 70, 83, 92, 96, 142, 146, 148, 149, 153, 156, 163, 165, 166, 168]
        },
        {
            directory: "projects/electrical",
            category: "Gate & access work",
            title: "Gate and access installation",
            caption: "Access gates, gate hardware, controls and related installation work.",
            numbers: [2, 3, 4, 7, 8, 12, 80, 100, 119, 127, 133, 138, 139, 140, 141]
        },
        {
            directory: "projects/electrical",
            category: "Site installations & cabling",
            title: "Electrical site and cabling work",
            caption: "Outdoor installations, cable routes, building work and electrical infrastructure.",
            numbers: [5, 6, 9, 10, 23, 27, 28, 33, 36, 38, 46, 47, 49, 58, 63, 65, 68, 75, 82, 86, 87, 93, 113, 114, 118, 120, 122, 124, 125, 128, 130, 134, 135, 136, 137, 144, 155, 158, 160, 161, 162, 164]
        },
        {
            directory: "projects/electrical",
            category: "Electrical testing & maintenance",
            title: "Electrical testing and maintenance",
            caption: "Technicians inspecting, testing or servicing electrical equipment and site wiring.",
            numbers: [40, 56, 67, 71, 72, 73, 76, 77, 85, 121, 159]
        },
        {
            directory: "solar/installations",
            category: "Rooftop solar panels",
            title: "Rooftop solar installation",
            caption: "Photovoltaic panels and rooftop solar installation work.",
            numbers: [24, 26, 74, 81, 84, 94, 129, 131, 132, 143]
        },
        {
            directory: "solar/installations",
            category: "Inverters & backup equipment",
            title: "Inverter and backup power",
            caption: "Wall-mounted inverter, battery and backup-power equipment.",
            numbers: [20, 25, 31, 51, 66, 79, 97, 98, 99, 109, 110, 111, 147, 157, 167]
        }
    ];
    const projectItemsFor = (groups) => groups.flatMap((group) =>
        group.numbers.map((number) => createGalleryItem(
            group.directory,
            number,
            group.category,
            `${group.title} photo ${number}`,
            group.caption
        ))
    );
    const electricalProjectItems = projectItemsFor(projectPhotoGroups.filter((group) => group.directory === "projects/electrical"));
    const solarProjectItems = projectItemsFor(projectPhotoGroups.filter((group) => group.directory === "solar/installations"));
    const allProjectItems = [...electricalProjectItems, ...solarProjectItems];
    const electricalProjectGallery = document.querySelector("#electricalProjectGallery");
    const solarProjectGallery = document.querySelector("#solarProjectGallery");
    const projectGallery = electricalProjectGallery || solarProjectGallery;
    const projectGalleryFilters = document.querySelector("#electricalGalleryFilters, #solarGalleryFilters");
    const drawer = document.querySelector("#imageDrawerModal");
    const galleryCatalog = drawer?.dataset.galleryCatalog;
    const galleryItems = solarProjectGallery || galleryCatalog === "solar"
        ? solarProjectItems
        : galleryCatalog === "all"
            ? allProjectItems
            : electricalProjectGallery || galleryCatalog === "electrical"
                ? electricalProjectItems
                : allProjectItems;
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










