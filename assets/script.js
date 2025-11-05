// You can add animations or transitions here later (page fade in/out etc.)
window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");
});
// Fade in when page loads
window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("fade-in");
});

// Smooth fade-out for internal navigation
document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("a");

  links.forEach(link => {
    link.addEventListener("click", e => {
      const href = link.getAttribute("href");
      // allow external links (mailto:, tel:, http:, https:, wa.me)
      if (!href || href.startsWith("mailto") || href.startsWith("tel") || href.startsWith("http") || href.startsWith("https") || href.includes("wa.me")) {
        return; // skip fade animation
      }

      // fade only for internal .html links
      if (href.endsWith(".html")) {
        e.preventDefault();
        document.body.classList.remove("fade-in");
        document.body.classList.add("fade-out");
        setTimeout(() => {
          window.location.href = href;
        }, 400);
      }
    });
  });
});
