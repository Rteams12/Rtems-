
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
const toast = document.getElementById("toast");

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;
  toast.classList.add("show");

  clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");

    setTimeout(() => {
      toast.hidden = true;
    }, 300);
  }, 2500);
}

// منوی موبایل
if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    navToggle.setAttribute("aria-expanded", isOpen);
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "بستن منو" : "باز کردن منو"
    );
  });
}

// دکمه‌های منو
document.querySelectorAll(".nav-link").forEach(button => {
  button.addEventListener("click", () => {
    showToast("این بخش فعلاً در دسترس نیست");

    mainNav?.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

console.log("R teams website loaded successfully!");
              
