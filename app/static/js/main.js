(function () {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Mobile menu
  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobileMenu");

  function setMenu(open) {
    if (!burger || !mobileMenu) return;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    mobileMenu.hidden = !open;
  }

  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      const expanded = burger.getAttribute("aria-expanded") === "true";
      setMenu(!expanded);
    });

    mobileMenu.addEventListener("click", (e) => {
      if (e.target.tagName === "A") setMenu(false);
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMenu(false);
    });
  }

  // Form (front-only)
  const form = document.getElementById("leadForm");
  const toast = document.getElementById("toast");

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.hidden = false;
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => (toast.hidden = true), 3200);
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const fd = new FormData(form);
      const name = String(fd.get("name") || "").trim();
      const contact = String(fd.get("contact") || "").trim();
      const style = String(fd.get("style") || "").trim();
      const size = String(fd.get("size") || "").trim();

      if (name.length < 2 || contact.length < 3 || !style || !size) {
        showToast("Заполни имя, контакт, стиль и размер — и отправляй снова.");
        return;
      }

      form.reset();
      showToast("Заявка отправлена! Мы свяжемся с тобой в ближайшее время.");
    });
  }
})();