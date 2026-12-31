(function () {
  "use strict";

  const DATA = window.PINOLEROS_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "tipicos_pinoleros_last_booking";

  const state = {
    activeCategory: "todos",
    searchQuery: "",
    selectedDishIds: new Set()
  };

  /* ------------------------------------------------------------------------
     Utilidades de formato y tiempo local (Managua UTC-6)
     ------------------------------------------------------------------------ */
  function formatCurrency(amount) {
    return "C$ " + Number(amount).toLocaleString("es-NI");
  }

  function updateLiveStatus() {
    const dot = document.getElementById("live-status-dot");
    const text = document.getElementById("live-status-text");
    if (!dot || !text) return;

    try {
      const managuaHour = Number(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "America/Managua",
          hour: "numeric",
          hour12: false
        }).format(new Date())
      );

      const isOpen =
        managuaHour >= DATA.restaurant.openHour &&
        managuaHour < DATA.restaurant.closeHour;

      if (isOpen) {
        dot.classList.remove("status-indicator--closed");
        text.textContent = "Abierto ahora en Managua · 7:00 a.m. – 11:00 p.m.";
      } else {
        dot.classList.add("status-indicator--closed");
        text.textContent = "Cerrado ahora · Abrimos todos los días a las 7:00 a.m.";
      }
    } catch (_err) {
      text.textContent = "Abierto todos los días · 7:00 a.m. – 11:00 p.m.";
    }
  }

  /* ------------------------------------------------------------------------
     Navegación, Scroll Spy y Drawer Móvil
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    const closeBtn = document.getElementById("drawer-close");
    const drawerLinks = drawer ? drawer.querySelectorAll("a") : [];

    function setDrawer(open) {
      if (!drawer || !toggle) return;
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    if (toggle) {
      toggle.addEventListener("click", () => setDrawer(true));
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", () => setDrawer(false));
    }
    if (drawer) {
      drawer.addEventListener("click", (event) => {
        if (event.target === drawer) setDrawer(false);
      });
    }
    drawerLinks.forEach((link) => {
      link.addEventListener("click", () => setDrawer(false));
    });

    window.addEventListener(
      "scroll",
      () => {
        if (!header) return;
        header.classList.toggle("is-scrolled", window.scrollY > 16);
      },
      { passive: true }
    );

    // Scroll spy para resaltar sección activa
    const navLinks = Array.from(document.querySelectorAll(".nav__link"));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = "#" + entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     Menú Interactivo y Pre-selección de Platillos
     ------------------------------------------------------------------------ */
  function renderMenuTabs() {
    const container = document.getElementById("menu-tabs");
    if (!container) return;

    container.innerHTML = "";
    DATA.categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "menu-tab" + (state.activeCategory === cat.id ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.activeCategory === cat.id));
      btn.textContent = cat.label;
      btn.addEventListener("click", () => {
        state.activeCategory = cat.id;
        renderMenuTabs();
        renderMenuGrid();
      });
      container.appendChild(btn);
    });
  }

  function updateSelectionBar() {
    const bar = document.getElementById("selection-bar");
    const countEl = document.getElementById("selection-count");
    const previewEl = document.getElementById("selection-preview");
    if (!bar || !countEl || !previewEl) return;

    const count = state.selectedDishIds.size;
    if (count === 0) {
      bar.hidden = true;
      return;
    }

    const selectedNames = DATA.menu
      .filter((item) => state.selectedDishIds.has(item.id))
      .map((item) => item.name);

    bar.hidden = false;
    countEl.textContent = count === 1 ? "1 platillo" : count + " platillos";
    previewEl.textContent = selectedNames.join(" · ");
  }

  function renderMenuGrid() {
    const grid = document.getElementById("menu-grid");
    const empty = document.getElementById("menu-empty");
    if (!grid || !empty) return;

    const query = state.searchQuery.trim().toLowerCase();
    const filtered = DATA.menu.filter((item) => {
      const matchesCat =
        state.activeCategory === "todos" || item.category === state.activeCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tag.toLowerCase().includes(query)
      );
    });

    grid.innerHTML = "";

    if (filtered.length === 0) {
      empty.hidden = false;
      return;
    }

    empty.hidden = true;

    filtered.forEach((item) => {
      const isSelected = state.selectedDishIds.has(item.id);
      const article = document.createElement("article");
      article.className = "menu-item";

      const top = document.createElement("div");
      const headerRow = document.createElement("div");
      headerRow.className = "menu-item__top";

      const title = document.createElement("h3");
      title.className = "menu-item__name";
      title.textContent = item.name;

      const price = document.createElement("span");
      price.className = "menu-item__price";
      price.textContent = formatCurrency(item.price);

      headerRow.appendChild(title);
      headerRow.appendChild(price);

      const desc = document.createElement("p");
      desc.className = "menu-item__desc";
      desc.textContent = item.description;

      top.appendChild(headerRow);
      top.appendChild(desc);

      const bottom = document.createElement("div");
      bottom.className = "menu-item__bottom";

      const tag = document.createElement("span");
      tag.className = "menu-item__tag";
      tag.textContent = item.tag;

      const selectBtn = document.createElement("button");
      selectBtn.type = "button";
      selectBtn.className = "menu-item__select" + (isSelected ? " is-selected" : "");
      selectBtn.textContent = isSelected ? "Pre-seleccionado" : "+ Pre-seleccionar";
      selectBtn.setAttribute("aria-pressed", String(isSelected));
      selectBtn.addEventListener("click", () => {
        if (state.selectedDishIds.has(item.id)) {
          state.selectedDishIds.delete(item.id);
        } else {
          state.selectedDishIds.add(item.id);
        }
        renderMenuGrid();
        updateSelectionBar();
      });

      bottom.appendChild(tag);
      bottom.appendChild(selectBtn);

      article.appendChild(top);
      article.appendChild(bottom);
      grid.appendChild(article);
    });
  }

  function initMenuControls() {
    const searchInput = document.getElementById("menu-search-input");
    const resetBtn = document.getElementById("reset-menu-btn");
    const clearSelectionBtn = document.getElementById("clear-selection-btn");
    const applySelectionBtn = document.getElementById("apply-selection-btn");
    const notesField = document.getElementById("res-notes");

    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        state.searchQuery = event.target.value;
        renderMenuGrid();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.activeCategory = "todos";
        state.searchQuery = "";
        if (searchInput) searchInput.value = "";
        renderMenuTabs();
        renderMenuGrid();
      });
    }

    if (clearSelectionBtn) {
      clearSelectionBtn.addEventListener("click", () => {
        state.selectedDishIds.clear();
        renderMenuGrid();
        updateSelectionBar();
      });
    }

    if (applySelectionBtn && notesField) {
      applySelectionBtn.addEventListener("click", () => {
        const selectedNames = DATA.menu
          .filter((item) => state.selectedDishIds.has(item.id))
          .map((item) => item.name);
        if (selectedNames.length > 0) {
          notesField.value = "Platillos de interés: " + selectedNames.join(", ") + ".";
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Agenda de Fin de Semana y Preguntas Frecuentes
     ------------------------------------------------------------------------ */
  function renderAgenda() {
    const container = document.getElementById("agenda-list");
    if (!container) return;

    container.innerHTML = "";
    DATA.agenda.forEach((entry) => {
      const row = document.createElement("div");
      row.className = "agenda-item";

      const day = document.createElement("div");
      day.className = "agenda-item__day";
      day.textContent = entry.day;

      const body = document.createElement("div");
      const title = document.createElement("h3");
      title.className = "agenda-item__title";
      title.textContent = entry.title;

      const desc = document.createElement("p");
      desc.className = "agenda-item__desc";
      desc.textContent = entry.description;

      body.appendChild(title);
      body.appendChild(desc);
      row.appendChild(day);
      row.appendChild(body);
      container.appendChild(row);
    });

    // Botón de pre-llenado de ocasión
    document.querySelectorAll("[data-prefill-occasion]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const select = document.getElementById("res-occasion");
        if (select) {
          select.value = btn.getAttribute("data-prefill-occasion");
        }
      });
    });
  }

  function renderFaqs() {
    const container = document.getElementById("faq-list");
    if (!container) return;

    container.innerHTML = "";
    DATA.faqs.forEach((faq, index) => {
      const item = document.createElement("div");
      item.className = "faq-item";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "faq-trigger";
      btn.setAttribute("aria-expanded", String(index === 0));
      btn.setAttribute("aria-controls", "faq-panel-" + index);

      const label = document.createElement("span");
      label.textContent = faq.question;

      const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      icon.setAttribute("width", "18");
      icon.setAttribute("height", "18");
      icon.setAttribute("viewBox", "0 0 24 24");
      icon.setAttribute("fill", "none");
      icon.setAttribute("stroke", "currentColor");
      icon.setAttribute("stroke-width", "1.8");
      icon.setAttribute("class", "faq-trigger__icon");
      icon.setAttribute("aria-hidden", "true");

      const l1 = document.createElementNS("http://www.w3.org/2000/svg", "line");
      l1.setAttribute("x1", "12");
      l1.setAttribute("y1", "5");
      l1.setAttribute("x2", "12");
      l1.setAttribute("y2", "19");
      const l2 = document.createElementNS("http://www.w3.org/2000/svg", "line");
      l2.setAttribute("x1", "5");
      l2.setAttribute("y1", "12");
      l2.setAttribute("x2", "19");
      l2.setAttribute("y2", "12");
      icon.appendChild(l1);
      icon.appendChild(l2);

      btn.appendChild(label);
      btn.appendChild(icon);

      const panel = document.createElement("div");
      panel.className = "faq-panel";
      panel.id = "faq-panel-" + index;
      panel.hidden = index !== 0;

      const p = document.createElement("p");
      p.textContent = faq.answer;
      p.style.margin = "0";
      panel.appendChild(p);

      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        panel.hidden = expanded;
      });

      item.appendChild(btn);
      item.appendChild(panel);
      container.appendChild(item);
    });
  }

  /* ------------------------------------------------------------------------
     Sistema de Reservaciones y Modal
     ------------------------------------------------------------------------ */
  function populateTimeSlots() {
    const select = document.getElementById("res-time");
    if (!select) return;

    // Horario de 07:00 a.m. a 09:30 p.m. en bloques de 30 minutos
    for (let h = 7; h <= 21; h += 1) {
      for (const m of [0, 30]) {
        if (h === 21 && m > 30) continue;
        const period = h >= 12 ? "p.m." : "a.m.";
        const displayHour = h > 12 ? h - 12 : h;
        const minStr = m === 0 ? "00" : "30";
        const label = displayHour + ":" + minStr + " " + period;

        const option = document.createElement("option");
        option.value = label;
        option.textContent = label;
        if (h === 12 && m === 30) option.selected = true;
        select.appendChild(option);
      }
    }
  }

  function setDefaultDate() {
    const dateInput = document.getElementById("res-date");
    if (!dateInput) return;

    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const formatted = yyyy + "-" + mm + "-" + dd;

    dateInput.min = formatted;
    dateInput.value = formatted;
  }

  function loadRecentBooking() {
    const box = document.getElementById("recent-booking");
    const detail = document.getElementById("recent-booking-detail");
    if (!box || !detail) return;

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const booking = JSON.parse(raw);
      box.hidden = false;
      detail.textContent =
        "Código " +
        booking.code +
        " · " +
        booking.name +
        " (" +
        booking.guests +
        " pers.) — " +
        booking.date +
        " a las " +
        booking.time;
    } catch (_err) {
      // Ignorar si localStorage no está disponible
    }
  }

  function buildReservationMessage(booking) {
    const lines = [
      "Hola, deseo confirmar una reservación en Típicos Pinoleros:",
      "Código: " + booking.code,
      "Nombre: " + booking.name,
      "Teléfono: " + booking.phone,
      "Fecha: " + booking.date,
      "Hora: " + booking.time,
      "Personas: " + booking.guests,
      "Área: " + booking.zone,
      "Motivo: " + booking.occasion
    ];
    if (booking.notes) {
      lines.push("Notas: " + booking.notes);
    }
    return lines.join("\n");
  }

  function openConfirmationModal(booking) {
    const backdrop = document.getElementById("reservation-modal");
    const summaryEl = document.getElementById("modal-summary");
    const waLink = document.getElementById("modal-whatsapp-link");
    const copyBtn = document.getElementById("modal-copy-btn");
    const feedback = document.getElementById("modal-copy-feedback");
    if (!backdrop || !summaryEl || !waLink || !copyBtn) return;

    summaryEl.innerHTML = "";
    const dl = document.createElement("dl");
    dl.className = "summary-list";

    const rows = [
      ["Código", booking.code],
      ["Titular", booking.name],
      ["Fecha y hora", booking.date + " · " + booking.time],
      ["Acompañantes", booking.guests],
      ["Área", booking.zone],
      ["Motivo", booking.occasion]
    ];
    if (booking.notes) {
      rows.push(["Notas", booking.notes]);
    }

    rows.forEach(([term, val]) => {
      const row = document.createElement("div");
      row.className = "summary-list__row";
      const dt = document.createElement("dt");
      dt.textContent = term;
      const dd = document.createElement("dd");
      dd.textContent = val;
      row.appendChild(dt);
      row.appendChild(dd);
      dl.appendChild(row);
    });
    summaryEl.appendChild(dl);

    const messageText = buildReservationMessage(booking);
    waLink.href =
      "https://wa.me/" +
      DATA.restaurant.whatsappNumber +
      "?text=" +
      encodeURIComponent(messageText);

    if (feedback) feedback.textContent = "";

    copyBtn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(messageText);
        if (feedback) {
          feedback.textContent = "Resumen copiado. Puede pegarlo en @tipicospinoleros.nic.";
        }
      } catch (_err) {
        if (feedback) {
          feedback.textContent = "No se pudo copiar automáticamente; utilice el botón de WhatsApp.";
        }
      }
    };

    backdrop.hidden = false;
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function initReservationForm() {
    const form = document.getElementById("reservation-form");
    const backdrop = document.getElementById("reservation-modal");
    const closeBtn = document.getElementById("modal-close");

    function closeModal() {
      if (!backdrop) return;
      backdrop.hidden = true;
      backdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }
    if (backdrop) {
      backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) closeModal();
      });
    }
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && backdrop && !backdrop.hidden) {
        closeModal();
      }
    });

    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("res-name");
      const phoneInput = document.getElementById("res-phone");
      const dateInput = document.getElementById("res-date");
      const timeInput = document.getElementById("res-time");
      const guestsInput = document.getElementById("res-guests");
      const zoneInput = document.getElementById("res-zone");
      const occasionInput = document.getElementById("res-occasion");
      const notesInput = document.getElementById("res-notes");

      const errors = [
        { input: nameInput, el: document.getElementById("err-name"), check: (v) => v.trim().length >= 3, msg: "Ingrese su nombre completo." },
        { input: phoneInput, el: document.getElementById("err-phone"), check: (v) => v.replace(/\D/g, "").length >= 8, msg: "Ingrese un número válido de al menos 8 dígitos." },
        { input: dateInput, el: document.getElementById("err-date"), check: (v) => Boolean(v), msg: "Seleccione una fecha." },
        { input: timeInput, el: document.getElementById("err-time"), check: (v) => Boolean(v), msg: "Seleccione una hora." }
      ];

      let hasError = false;
      errors.forEach(({ input, el, check, msg }) => {
        if (!input || !el) return;
        const valid = check(input.value);
        input.classList.toggle("is-invalid", !valid);
        el.textContent = valid ? "" : msg;
        if (!valid) hasError = true;
      });

      if (hasError) return;

      const randomCode = "TP-" + Math.floor(1000 + Math.random() * 9000);
      const booking = {
        code: randomCode,
        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        date: dateInput.value,
        time: timeInput.value,
        guests: guestsInput.value,
        zone: zoneInput.value,
        occasion: occasionInput.value,
        notes: notesInput.value.trim()
      };

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
      } catch (_err) {
        // Ignorar si el almacenamiento está bloqueado
      }

      loadRecentBooking();
      openConfirmationModal(booking);
    });
  }

  /* ------------------------------------------------------------------------
     Animaciones de aparición sutiles
     ------------------------------------------------------------------------ */
  function initRevealObserver() {
    const targets = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Inicialización
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    updateLiveStatus();
    initNavigation();
    renderMenuTabs();
    renderMenuGrid();
    initMenuControls();
    renderAgenda();
    renderFaqs();
    populateTimeSlots();
    setDefaultDate();
    loadRecentBooking();
    initReservationForm();
    initRevealObserver();
  });
})();
