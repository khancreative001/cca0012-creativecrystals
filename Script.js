// DROPDOWN TOGGLE (hover for desktop, click for mobile)
document.querySelectorAll(".dropdown").forEach((dropdown) => {
  const btn = dropdown.querySelector(".drop-btn");
  const menu = dropdown.querySelector(".dropdown-menu");

  // Desktop: show on hover
  dropdown.addEventListener("mouseenter", () => {
    if (window.innerWidth > 768) {
      menu.style.display = "block";
    }
  });
  dropdown.addEventListener("mouseleave", () => {
    if (window.innerWidth > 768) {
      menu.style.display = "none";
    }
  });

  // Mobile: toggle on click
  btn.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      const isVisible = menu.style.display === "block";
      menu.style.display = isVisible ? "none" : "block";
    }
  });
});

// MOBILE MENU TOGGLE
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });
}

// SIMPLE SEARCH HANDLER
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

if (searchBtn && searchInput) {
  searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (!query) return;
    console.log("Spout’s search:", query);
    alert(`Searching Spout’s Updates & Global Charts for: "${query}"`);
  });
}
