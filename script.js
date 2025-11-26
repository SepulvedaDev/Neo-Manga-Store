// ===========================
// UTILIDADES & HELPERS
// ===========================

document.addEventListener("DOMContentLoaded", () => {
  initHeaderScroll();
  initNavToggle();
  initClock();
  initLocationAndWeather();
  initRevealOnScroll();
  initGlitchText();
  initYearFooter();
});

// ===========================
// HEADER: Cambiar altura al hacer scroll
// ===========================

function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add("site-header--scrolled");
    } else {
      header.classList.remove("site-header--scrolled");
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// ===========================
// NAV MOBILE TOGGLE
// ===========================

function initNavToggle() {
  const toggle = document.querySelector(".site-header__toggle");
  const nav = document.getElementById("primary-nav");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("site-nav--open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Cerrar menú al seleccionar un enlace
  nav.addEventListener("click", (event) => {
    if (event.target.matches(".site-nav__link")) {
      nav.classList.remove("site-nav--open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

// ===========================
// RELOJ DIGITAL HUD
// ===========================

function initClock() {
  const clockEl = document.querySelector(".site-header__clock");
  if (!clockEl) return;

  const formatter = new Intl.DateTimeFormat("es-CL", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const updateClock = () => {
    const now = new Date();
    clockEl.textContent = formatter.format(now);
  };

  updateClock();
  setInterval(updateClock, 1000);
}

// ===========================
// GEO + CLIMA
// ===========================

function initLocationAndWeather() {
  const locEl = document.querySelector(".site-header__location");
  const weatherEl = document.querySelector(".site-header__weather");
  if (!locEl || !weatherEl || !("geolocation" in navigator)) {
    return;
  }

  // NOTA: Reemplaza con tu propia API de clima (p. ej., OpenWeatherMap)
  // y tu API KEY real.
  const WEATHER_API_KEY = "TU_API_KEY_AQUI"; // <-- reemplazar
  const WEATHER_ENDPOINT = "https://api.openweathermap.org/data/2.5/weather";

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;

      locEl.textContent = `Lat: ${latitude.toFixed(2)}, Lon: ${longitude.toFixed(
        2
      )}`;

      if (!WEATHER_API_KEY) {
        // Si el desarrollador aún no configuró la API key, no intentamos llamar.
        weatherEl.textContent = "Clima: configurar API de clima";
        return;
      }

      const url = `${WEATHER_ENDPOINT}?lat=${latitude}&lon=${longitude}&units=metric&lang=es&appid=${WEATHER_API_KEY}`;

      fetch(url)
        .then((res) => res.json())
        .then((data) => {
          if (!data || !data.main) {
            throw new Error("Respuesta de clima no válida");
          }
          const temp = Math.round(data.main.temp);
          const desc =
            data.weather && data.weather[0] ? data.weather[0].description : "";
          weatherEl.textContent = `Clima: ${temp}°C, ${desc}`;
        })
        .catch(() => {
          weatherEl.textContent = "Clima: no disponible";
        });
    },
    (err) => {
      console.warn("No se pudo obtener la ubicación:", err);
      locEl.textContent = "Ubicación no disponible";
      weatherEl.textContent = "Clima: no disponible";
    }
  );
}

// ===========================
// ANIMACIONES AL HACER SCROLL
// ===========================

function initRevealOnScroll() {
  const revealEls = document.querySelectorAll(".js-reveal");
  if (!("IntersectionObserver" in window) || !revealEls.length) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      }
    },
    {
      threshold: 0.2,
    }
  );

  revealEls.forEach((el) => observer.observe(el));
}

// ===========================
// GLITCH TEXT: sincronizar data-text
// ===========================

function initGlitchText() {
  const glitchEls = document.querySelectorAll(".glitch-text");
  glitchEls.forEach((el) => {
    if (!el.dataset.text) {
      el.dataset.text = el.textContent.trim();
    }
  });
}

// ===========================
// FOOTER YEAR
// ===========================

function initYearFooter() {
  const yearEl = document.getElementById("year");
  if (!yearEl) return;
  yearEl.textContent = new Date().getFullYear();
}
