const reveals = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reduceMotion) {
  document.documentElement.classList.add("motion-enabled");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  reveals.forEach((el) => observer.observe(el));
}
const header = document.querySelector(".site-header");
let lastY = window.scrollY;
if (header && !reduceMotion) {
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    header.style.transform = y > lastY && y > 180 ? "translateY(-100%)" : "translateY(0)";
    header.style.transition = "transform .3s ease";
    lastY = y;
  }, { passive: true });
}
