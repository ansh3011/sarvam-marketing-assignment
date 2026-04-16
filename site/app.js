const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  const revealTargets = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealTargets.forEach((node) => {
    const rect = node.getBoundingClientRect();

    if (rect.top < window.innerHeight * 0.92) {
      node.classList.add("visible");
      return;
    }

    observer.observe(node);
  });
}

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;

    faqItems.forEach((other) => {
      if (other !== item) {
        other.open = false;
      }
    });
  });
});

const featureLists = document.querySelectorAll("[data-feature-list]");

featureLists.forEach((list) => {
  const items = Array.from(list.querySelectorAll(".feature-item"));

  items.forEach((item) => {
    const symbol = item.querySelector(".feature-item-symbol");

    item.addEventListener("toggle", () => {
      if (!item.open) {
        if (symbol) symbol.textContent = "+";
        return;
      }

      items.forEach((other) => {
        const otherSymbol = other.querySelector(".feature-item-symbol");

        if (other !== item) {
          other.open = false;
          if (otherSymbol) otherSymbol.textContent = "+";
        }
      });

      if (symbol) symbol.textContent = "−";
    });

    if (symbol) symbol.textContent = item.open ? "−" : "+";
  });
});

const footer = document.querySelector(".footer");

if (footer) {
  const footerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        footer.classList.toggle("footer-active", entry.isIntersecting);
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
  );

  footerObserver.observe(footer);
}
