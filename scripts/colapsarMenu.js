const btnMenu = document.getElementById("btnMenu");
const mobileMenu = document.getElementById("mobileMenu");

if (btnMenu && mobileMenu) {
  btnMenu.addEventListener("click", () => {
    mobileMenu.classList.toggle("header__menu__mobile__hidden");
  });
}
