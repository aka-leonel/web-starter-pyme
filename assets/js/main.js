(() => {
  const DEFAULT_PHONE = "5491112345678"; // Código país + área sin + ni espacios
  const DEFAULT_MESSAGE = "Hola, vi su sitio web y quiero hacer una consulta.";

  const buildWaUrl = (phone, text) => {
    const cleanPhone = String(phone || DEFAULT_PHONE).replace(/\D/g, "");
    const params = new URLSearchParams({ text: text || DEFAULT_MESSAGE });
    return `https://wa.me/${cleanPhone}?${params.toString()}`;
  };

  // Menú mobile accesible
  const navToggle = document.querySelector("[data-nav-toggle]");
  const siteNav = document.querySelector("[data-nav]");

  if (navToggle && siteNav) {
    const setMenuState = (open) => {
      siteNav.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuState(!isOpen);
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuState(false);
    });
  }

  // Enlaces dinámicos a WhatsApp (soporta data-wa-phone y data-wa-service)
  document.querySelectorAll("[data-wa-link]").forEach((el) => {
    const phone = el.getAttribute("data-wa-phone") || DEFAULT_PHONE;
    const service = el.getAttribute("data-wa-service");
    const customMsg = el.getAttribute("data-wa-message");

    const message = customMsg
      ? customMsg
      : service
        ? `Hola, vi su sitio web y quiero consultar por: ${service}.`
        : DEFAULT_MESSAGE;

    el.setAttribute("href", buildWaUrl(phone, message));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  // Año dinámico en footer
  const yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
