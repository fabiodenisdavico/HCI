"use strict";

const menuToggle = document.querySelector(".toggle");
const menu = document.querySelector("#menu");
const header = document.querySelector(".top");

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menu.classList.toggle("open", isOpen);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menu.classList.contains("open")) {
      return;
    }

    menu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.focus();
  });
}

if (header) {
  const updateHeaderOnScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  };

  window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });
  updateHeaderOnScroll();
}

document.addEventListener('DOMContentLoaded', function () {
    const chips = document.querySelectorAll('.crowdfund-hero-card .chip');
    const donateBtn = document.getElementById('hero-donate-btn');
    const amountSpan = document.getElementById('hero-donate-amount');

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        // Rimuove lo stato selezionato da tutti i chip
        chips.forEach(function (c) { c.classList.remove('selected'); });
        // Attiva il chip cliccato
        this.classList.add('selected');

        const amount = this.getAttribute('data-amount');

        // Aggiorna la cifra nel testo del pulsante
        if (amountSpan) {
          amountSpan.textContent = amount;
        }

        // Aggiorna il parametro donazione nell'URL del link (usando URL relativo pulito)
        if (donateBtn) {
          donateBtn.href = 'checkout-1.html?progetto=archivi&donazione=' + amount;
        }
      });
    });
  });