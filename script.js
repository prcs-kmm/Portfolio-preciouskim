// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

//Fade-in 
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(function (item) {
    observer.observe(item);
  });
} else {
 
  revealItems.forEach(function (item) {
    item.classList.add("in");
  });
}

// Close the phone menu
const menu = document.getElementById("menu");

document.querySelectorAll("#mainNav .nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("show");
  });
});