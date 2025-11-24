
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector(".nav-toggle");
  const mobile = document.querySelector(".nav-mobile");
  if (!toggle || !mobile) return;
  toggle.addEventListener("click", () => {
    mobile.classList.toggle("open");
  });
});
