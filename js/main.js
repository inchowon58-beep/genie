document.querySelectorAll(".faq-item h3").forEach((heading) => {
  heading.setAttribute("tabindex", "0");
  heading.style.cursor = "pointer";
});