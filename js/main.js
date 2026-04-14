/**
 * MG Advocacia — Scripts principais
 * - Ícones Lucide
 * - Navegação mobile e header ao rolar
 * - Rolagem suave para âncoras internas
 * - Animação de entrada (Intersection Observer)
 * - Contadores numéricos
 * - Formulário de contato (demo)
 */

(function () {
  "use strict";

  // ---------------------------------------------------------------------------
  // Configuração — altere o número do WhatsApp (DDI + DDD + número, só dígitos)
  // ---------------------------------------------------------------------------
  var WHATSAPP_NUMBER = "5511999999999";
  var WHATSAPP_DEFAULT_TEXT = "Olá, vim pelo site.";

  /**
   * Monta URL do WhatsApp com texto codificado.
   */
  function buildWhatsAppUrl(message) {
    var text = message || WHATSAPP_DEFAULT_TEXT;
    return (
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(text)
    );
  }

  /**
   * Atualiza todos os links [data-wa-link] com o número configurado acima.
   */
  function initWhatsAppLinks() {
    var links = document.querySelectorAll("a[data-wa-link]");
    links.forEach(function (anchor) {
      var href = anchor.getAttribute("href");
      if (!href || href.indexOf("wa.me") === -1) return;
      try {
        var url = new URL(href);
        var text = url.searchParams.get("text") || WHATSAPP_DEFAULT_TEXT;
        anchor.href = buildWhatsAppUrl(text);
      } catch (e) {
        anchor.href = buildWhatsAppUrl(WHATSAPP_DEFAULT_TEXT);
      }
    });
  }

  // Ícones Lucide (biblioteca carregada no HTML antes deste arquivo)
  function initIcons() {
    if (typeof lucide !== "undefined" && lucide.createIcons) {
      lucide.createIcons();
    }
  }

  // Header com sombra após rolagem
  function initHeaderScroll() {
    var header = document.querySelector(".site-header");
    if (!header) return;

    function update() {
      if (window.scrollY > 24) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  // Menu mobile
  function initMobileNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".nav");
    if (!toggle || !nav) return;

    function closeMenu() {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    function openMenu() {
      toggle.setAttribute("aria-expanded", "true");
      nav.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 900px)").matches) {
          closeMenu();
        }
      });
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) {
        closeMenu();
      }
    });
  }

  /**
   * Rolagem suave para links internos (respeita prefers-reduced-motion no CSS)
   */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        var id = anchor.getAttribute("href");
        if (!id || id === "#") return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        var header = document.querySelector(".site-header");
        var offset = header ? header.offsetHeight : 0;
        var top =
          target.getBoundingClientRect().top + window.scrollY - offset - 12;
        window.scrollTo({
          top: Math.max(0, top),
          behavior: "smooth",
        });
        if (history.replaceState) {
          history.replaceState(null, "", id);
        }
      });
    });
  }

  // Elementos .reveal ganham .is-visible ao entrar na viewport
  function initReveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;

    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    nodes.forEach(function (el) {
      observer.observe(el);
    });
  }

  /**
   * Anima número de 0 até data-count (efeito contador)
   */
  function animateCount(el, target, duration) {
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.round(eased * target);
      el.textContent = String(current);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = String(target);
      }
    }

    requestAnimationFrame(step);
  }

  function initCounters() {
    var counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;

    if (!("IntersectionObserver" in window)) {
      counters.forEach(function (el) {
        var n = parseInt(el.getAttribute("data-count"), 10);
        if (!isNaN(n)) el.textContent = String(n);
      });
      return;
    }

    var done = new WeakSet();

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting || done.has(entry.target)) return;
          done.add(entry.target);
          var el = entry.target;
          var target = parseInt(el.getAttribute("data-count"), 10);
          if (isNaN(target)) return;
          animateCount(el, target, 1600);
          observer.unobserve(el);
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Formulário — apenas feedback visual (sem backend)
  function initForm() {
    var form = document.getElementById("form-contato");
    if (!form) return;

    var disclaimer = form.querySelector(".form-disclaimer");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      form.classList.add("is-sent");
      if (disclaimer) {
        disclaimer.textContent =
          "Mensagem registrada na demonstração. Em um site real, conecte este formulário ao seu e-mail ou CRM.";
      }
      form.reset();
    });
  }

  function setYear() {
    var el = document.getElementById("ano-atual");
    if (el) {
      el.textContent = String(new Date().getFullYear());
    }
  }

  /**
   * Abas da seção Equipe: filtra cards por data-setor (um único painel com fotos).
   */
  function initEquipeTabs() {
    var root = document.querySelector("[data-tabs]");
    if (!root) return;

    var buttons = root.querySelectorAll('[role="tab"]');
    var cards = root.querySelectorAll(".funcionario-card");
    if (!buttons.length) return;

    var modes = ["todos", "advogados", "admin"];

    function filterCards(mode) {
      if (!cards.length) return;
      cards.forEach(function (card) {
        var setor = card.getAttribute("data-setor");
        var show = false;
        if (mode === "todos") {
          show = true;
        } else if (mode === "advogados") {
          show =
            setor === "socio" ||
            setor === "advogado" ||
            setor === "estagiario";
        } else if (mode === "admin") {
          show = setor === "admin";
        }
        card.hidden = !show;
      });
    }

    function activate(index) {
      var mode = modes[index] || "todos";
      buttons.forEach(function (btn, i) {
        var isOn = i === index;
        btn.classList.toggle("is-active", isOn);
        btn.setAttribute("aria-selected", isOn ? "true" : "false");
        btn.setAttribute("tabindex", isOn ? "0" : "-1");
      });
      filterCards(mode);
      if (typeof lucide !== "undefined" && lucide.createIcons) {
        lucide.createIcons();
      }
    }

    buttons.forEach(function (btn, index) {
      btn.addEventListener("click", function () {
        activate(index);
      });
      btn.addEventListener("keydown", function (e) {
        var key = e.key;
        var last = buttons.length - 1;
        var next = index;
        if (key === "ArrowRight" || key === "ArrowDown") {
          next = index >= last ? 0 : index + 1;
          e.preventDefault();
          buttons[next].focus();
          activate(next);
        } else if (key === "ArrowLeft" || key === "ArrowUp") {
          next = index <= 0 ? last : index - 1;
          e.preventDefault();
          buttons[next].focus();
          activate(next);
        } else if (key === "Home") {
          e.preventDefault();
          buttons[0].focus();
          activate(0);
        } else if (key === "End") {
          e.preventDefault();
          buttons[last].focus();
          activate(last);
        }
      });
    });

    activate(0);
  }

  // Inicialização
  document.addEventListener("DOMContentLoaded", function () {
    initWhatsAppLinks();
    initIcons();
    initHeaderScroll();
    initMobileNav();
    initSmoothScroll();
    initReveal();
    initCounters();
    initForm();
    initEquipeTabs();
    setYear();
  });
})();
