(() => {
  const revealSelector = [
    "main > section",
    "main > div",
    "main section",
    "main section > div",
    "main article",
    "main form",
    "main hr",
    "main h1",
    "main h2",
    "main h3",
    "main h4",
    "main p",
    "main li",
    "main img",
    "main button",
    "main a[href]",
    "main span",
    "main strong",
    "main b",
    "[data-count]",
    "main [class~='grid']",
    "main [class*='grid-cols-']",
    "main [class*='columns-']",
    "main [class*='col-span-']",
    "main [class*='card']",
    "main div[class*='rounded']",
    "main div[class*='shadow-']",
    "main .material-symbols-outlined",
    "main .fa-solid",
    "main .fa-regular",
    "main .fa-brands",
    "main i[class*='fa-']",
    "main [data-icon]",
    "header > div",
    "header a[href]",
    "header button",
    "header img",
    "header .material-symbols-outlined",
    "header .fa-solid",
    "header .fa-regular",
    "header .fa-brands",
    "header i[class*='fa-']",
    "header [data-icon]",
    "footer",
    "footer a[href]",
    "footer button",
    "footer p",
    "footer img",
    "footer .material-symbols-outlined",
    "footer .fa-solid",
    "footer .fa-regular",
    "footer .fa-brands",
    "footer i[class*='fa-']",
    "footer [data-icon]",
    "[data-chart='donut']",
    "[data-chart='line']"
  ].join(",");
  const directions = [
    "left",
    "bottom",
    "right",
    "top",
    "middle-in",
    "middle-out",
    "roll-left",
    "roll-right",
    "spin-in",
    "spin-out"
  ];
  const iconSelector = ".material-symbols-outlined, .fa-solid, .fa-regular, .fa-brands, .fa, [data-icon]";
  const phoneTargets = new Map([
    ["+27 81 827 6288", "27818276288"],
    ["+27 81 550 7926", "27815507926"]
  ]);

  function getCounter(element) {
    const text = element.textContent.trim();
    const match = text.match(/^(-?[\d,]+(?:\.\d+)?)(\s*%)?$/);
    const hasTarget = element.hasAttribute("data-count");

    if (!hasTarget && !(match && match[2])) return null;

    const target = hasTarget
      ? Number(element.dataset.count)
      : Number(match[1].replace(/,/g, ""));

    if (!Number.isFinite(target)) return null;

    const decimals = Number.parseInt(element.dataset.countDecimals || "0", 10);
    return {
      target,
      decimals: Number.isFinite(decimals) ? decimals : 0,
      prefix: element.dataset.countPrefix || "",
      suffix: element.dataset.countSuffix || (match && match[2] ? "%" : ""),
      finalText: element.dataset.countFinal || "",
      formatter: new Intl.NumberFormat(undefined, {
        minimumFractionDigits: Number.isFinite(decimals) ? decimals : 0,
        maximumFractionDigits: Number.isFinite(decimals) ? decimals : 0,
        useGrouping: element.dataset.countGrouping === "true"
      })
    };
  }

  function renderCounter(element, counter, value) {
    element.textContent = value === counter.target && counter.finalText
      ? counter.finalText
      : `${counter.prefix}${counter.formatter.format(value)}${counter.suffix}`;
  }

  function preparePhoneCounters() {
    document.querySelectorAll("a[href^='tel:']").forEach((link) => {
      const walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
      const textNodes = [];

      while (walker.nextNode()) textNodes.push(walker.currentNode);

      textNodes.forEach((textNode) => {
        const phone = (textNode.nodeValue || "").replace(/\s+/g, " ").trim();
        const target = phoneTargets.get(phone);
        if (!target || !textNode.parentNode) return;

        const counter = document.createElement("span");
        counter.dataset.count = target;
        counter.dataset.countPrefix = "+";
        counter.dataset.countFinal = phone;
        counter.textContent = phone;
        textNode.parentNode.replaceChild(counter, textNode);

        if (!link.hasAttribute("aria-label")) {
          const linkLabel = link.textContent.replace(phone, "").replace(/\s+/g, " ").trim();
          link.setAttribute("aria-label", linkLabel ? `${linkLabel} ${phone}` : `Call ${phone}`);
        }
      });
    });
  }

  function prepareAddressCounters() {
    document.querySelectorAll("main p, main address").forEach((address) => {
      const walker = document.createTreeWalker(address, NodeFilter.SHOW_TEXT);
      const textNodes = [];

      while (walker.nextNode()) textNodes.push(walker.currentNode);

      textNodes.forEach((textNode) => {
        const text = textNode.nodeValue || "";
        if (!/^Stand no 914\b/i.test(text.replace(/\s+/g, " ").trim())) return;

        const parts = document.createDocumentFragment();
        const numbers = /\b(914|2|0751)\b/g;
        let lastIndex = 0;
        let match;

        while ((match = numbers.exec(text)) !== null) {
          parts.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));

          const counter = document.createElement("span");
          counter.dataset.count = match[1] === "0751" ? "751" : match[1];
          counter.dataset.countFinal = match[1];
          counter.textContent = match[1];
          parts.appendChild(counter);
          lastIndex = numbers.lastIndex;
        }

        if (lastIndex) {
          parts.appendChild(document.createTextNode(text.slice(lastIndex)));
          textNode.parentNode.replaceChild(parts, textNode);
        }
      });
    });
  }

  function wrapDigitsWithCounters(textNode) {
    const text = textNode.nodeValue || "";
    const parts = document.createDocumentFragment();
    const numbers = /\d+/g;
    let lastIndex = 0;
    let match;

    while ((match = numbers.exec(text)) !== null) {
      parts.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));

      const counter = document.createElement("span");
      counter.dataset.count = String(Number(match[0]));
      counter.dataset.countFinal = match[0];
      counter.textContent = match[0];
      parts.appendChild(counter);
      lastIndex = numbers.lastIndex;
    }

    if (lastIndex && textNode.parentNode) {
      parts.appendChild(document.createTextNode(text.slice(lastIndex)));
      textNode.parentNode.replaceChild(parts, textNode);
    }
  }

  function prepareCompanyCounters() {
    document.querySelectorAll("footer p").forEach((details) => {
      const walker = document.createTreeWalker(details, NodeFilter.SHOW_TEXT);
      const textNodes = [];

      while (walker.nextNode()) textNodes.push(walker.currentNode);

      textNodes.forEach((textNode) => {
        const text = textNode.nodeValue || "";
        const normalized = text.replace(/\s+/g, " ").trim();
        if (!normalized.startsWith("Established 2017") ||
            !normalized.includes("Reg: 2017/417275/07")) return;

        wrapDigitsWithCounters(textNode);
      });
    });
  }

  function prepareCopyrightCounters() {
    document.querySelectorAll("footer p").forEach((copyright) => {
      const walker = document.createTreeWalker(copyright, NodeFilter.SHOW_TEXT);
      const textNodes = [];

      while (walker.nextNode()) textNodes.push(walker.currentNode);

      textNodes.forEach((textNode) => {
        const text = (textNode.nodeValue || "").replace(/\s+/g, " ").trim();
        if (text.includes("2017") && text.includes("2026")) {
          wrapDigitsWithCounters(textNode);
        }
      });
    });
  }

  function animateCounter(element, counter, countUp, counterStates) {
    const state = counterStates.get(element);
    if (!state) return;

    if (countUp && state.frame && state.direction === "up") {
      state.resetAfterFinish = false;
      return;
    }

    if (!countUp && state.frame && state.direction === "up") {
      state.resetAfterFinish = true;
      return;
    }

    if (state.frame) cancelAnimationFrame(state.frame);
    state.resetAfterFinish = false;

    const startValue = state.value;
    const endValue = countUp ? counter.target : 0;
    if (startValue === endValue) {
      state.direction = "idle";
      return;
    }

    const startTime = performance.now();
    const duration = 900;
    state.direction = countUp ? "up" : "down";

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      state.value = startValue + (endValue - startValue) * easedProgress;
      renderCounter(element, counter, progress === 1 ? endValue : state.value);

      if (progress < 1) {
        state.frame = requestAnimationFrame(tick);
        return;
      }

      state.frame = 0;
      state.value = endValue;
      state.direction = "idle";
      if (state.resetAfterFinish) {
        state.resetAfterFinish = false;
        animateCounter(element, counter, false, counterStates);
      }
    }

    state.frame = requestAnimationFrame(tick);
  }

  function prepareChart(chart) {
    const selector = chart.dataset.chart === "donut"
      ? "[data-chart-segment]"
      : "[data-chart-path]";

    chart.querySelectorAll(selector).forEach((shape) => {
      if (typeof shape.getTotalLength !== "function") return;
      shape.style.setProperty("--chart-length", String(shape.getTotalLength()));
      shape.dataset.chartReady = "true";
    });
  }

  function init() {
    preparePhoneCounters();
    prepareAddressCounters();
    prepareCompanyCounters();
    prepareCopyrightCounters();
    const elements = Array.from(document.querySelectorAll(revealSelector));
    const charts = elements.filter((element) => element.matches("[data-chart]"));
    charts.forEach(prepareChart);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
      document.addEventListener("click", (event) => {
        if (!(event.target instanceof Element)) return;
        const icon = event.target.closest(iconSelector);
        if (!icon) return;

        icon.classList.remove("icon-click-spin");
        void icon.offsetWidth;
        icon.classList.add("icon-click-spin");
        icon.addEventListener("animationend", (animationEvent) => {
          if (animationEvent.animationName === "icon-spin-roll") {
            icon.classList.remove("icon-click-spin");
          }
        }, { once: true });
      });
    }

    if (prefersReducedMotion ||
        !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const counters = new Map();
    const counterStates = new Map();
    const siblingCounts = new Map();
    elements.forEach((element, index) => {
      element.classList.add("scroll-reveal");
      element.dataset.reveal = directions[index % directions.length];

      const counter = getCounter(element);
      if (counter) {
        counters.set(element, counter);
        counterStates.set(element, {
          value: 0,
          frame: 0,
          direction: "idle",
          resetAfterFinish: false
        });
        renderCounter(element, counter, 0);
      }

      const parent = element.parentElement;
      const siblingIndex = siblingCounts.get(parent) || 0;
      siblingCounts.set(parent, siblingIndex + 1);
      element.style.setProperty("--reveal-delay", `${Math.min(siblingIndex * 65, 260)}ms`);
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
        const counter = counters.get(entry.target);
        if (counter) {
          animateCounter(entry.target, counter, entry.isIntersecting, counterStates);
        }
      });
    }, {
      threshold: 0.01,
      rootMargin: "0px 0px -24px 0px"
    });

    elements.forEach((element) => observer.observe(element));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
