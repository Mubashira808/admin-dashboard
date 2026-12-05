const menuBtn = document.getElementById("menuBtn");
const navContainer = document.getElementById("navContainer");
const navOptions = document.querySelectorAll(".nav-option");
const mobileQuery = window.matchMedia("(max-width: 850px)");

function setNavState(isToggled) {
  navContainer.classList.toggle("nav-toggled", isToggled);
  menuBtn.setAttribute("aria-expanded", String(isToggled));
}

// Hamburger button: collapses the sidebar on desktop, opens the menu on mobile
menuBtn.addEventListener("click", () => {
  setNavState(!navContainer.classList.contains("nav-toggled"));
});

// Highlight the clicked menu item (Logout keeps its own behaviour)
navOptions.forEach((option) => {
  option.addEventListener("click", (event) => {
    event.preventDefault(); // href="#" would otherwise jump to the top

    if (option.classList.contains("logout")) return;

    navOptions.forEach((item) => item.classList.remove("active"));
    option.classList.add("active");

    // close the slide-in menu after choosing an item on small screens
    if (mobileQuery.matches) setNavState(false);
  });
});

// Reset when crossing the mobile/desktop breakpoint so the menu never gets stuck
mobileQuery.addEventListener("change", () => setNavState(false));