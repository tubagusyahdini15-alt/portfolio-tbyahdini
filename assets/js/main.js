/*
 * main.js — render isi dari data.js + interaksi + animasi scroll.
 */
(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  if (!data) return;

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function stagger(node, index, step) {
    node.style.setProperty("--reveal-delay", (index * (step || 0.1)).toFixed(2) + "s");
  }

  /* ================= render: statistik hero ================= */

  var statsBox = document.getElementById("heroStats");
  data.profile.stats.forEach(function (stat) {
    var wrap = el("div", "stat");
    var value = el("p", "stat-value");
    var number = el("span", "stat-number", stat.plain ? String(stat.value) : "0");
    number.dataset.count = stat.value;
    number.dataset.plain = stat.plain ? "1" : "";
    value.appendChild(number);
    if (stat.suffix) value.appendChild(el("span", "stat-suffix", stat.suffix));
    wrap.appendChild(value);
    wrap.appendChild(el("p", "stat-label", stat.label));
    statsBox.appendChild(wrap);
  });

  /* ================= render: marquee ================= */

  var marqueeTrack = document.getElementById("marqueeTrack");
  // Dua salinan agar putarannya mulus; salinan kedua disembunyikan dari AT
  // lewat aria-hidden pada wadah marquee.
  for (var copy = 0; copy < 2; copy++) {
    data.marqueeRoles.forEach(function (role) {
      marqueeTrack.appendChild(el("span", "marquee-item", role));
    });
  }

  /* ================= render: tentang ================= */

  var aboutText = document.getElementById("aboutText");
  data.profile.about.forEach(function (paragraph) {
    aboutText.appendChild(el("p", null, paragraph));
  });

  /* ================= render: peran ================= */

  var roleGrid = document.getElementById("roleGrid");
  data.roles.forEach(function (role, i) {
    var card = el("article", "role-card reveal");
    stagger(card, i, 0.12);
    card.appendChild(el("p", "role-number", "Peran 0" + (i + 1)));
    card.appendChild(el("h3", null, role.title));
    card.appendChild(el("p", "role-roles", role.roles));
    card.appendChild(el("p", "role-description", role.description));
    roleGrid.appendChild(card);
  });

  /* ================= render: accordion keahlian ================= */

  var accordion = document.getElementById("expertiseAccordion");
  data.expertise.forEach(function (area, i) {
    var item = el("div", "accordion-item reveal");
    stagger(item, i, 0.08);

    var button = el("button", "accordion-button");
    button.type = "button";
    button.id = "expertise-button-" + i;
    button.setAttribute("aria-expanded", i === 0 ? "true" : "false");
    button.setAttribute("aria-controls", "expertise-panel-" + i);
    button.appendChild(el("span", "accordion-index", "0" + (i + 1)));
    button.appendChild(el("span", "accordion-title", area.title));
    button.appendChild(el("span", "accordion-icon"));
    if (i === 0) item.classList.add("open");

    var panel = el("div", "accordion-panel");
    panel.id = "expertise-panel-" + i;
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", "expertise-button-" + i);
    if (i !== 0) {
      panel.hidden = true;
      panel.inert = true;
    }
    var inner = el("div", "accordion-panel-inner");
    var list = el("ul");
    area.items.forEach(function (text) {
      list.appendChild(el("li", null, text));
    });
    inner.appendChild(list);
    panel.appendChild(inner);

    function closeItem(openItem) {
      openItem.classList.remove("open");
      openItem.querySelector(".accordion-button").setAttribute("aria-expanded", "false");
      var openPanel = openItem.querySelector(".accordion-panel");
      // Sembunyikan dari teknologi bantu setelah animasi tutup selesai.
      window.setTimeout(function () {
        if (!openItem.classList.contains("open")) {
          openPanel.hidden = true;
          openPanel.inert = true;
        }
      }, reducedMotion ? 0 : 580);
    }

    button.addEventListener("click", function () {
      var willOpen = !item.classList.contains("open");
      accordion.querySelectorAll(".accordion-item.open").forEach(closeItem);
      if (willOpen) {
        panel.hidden = false;
        panel.inert = false;
        // Paksa reflow agar transisi grid-rows berjalan dari keadaan tertutup.
        void panel.offsetHeight;
        item.classList.add("open");
        button.setAttribute("aria-expanded", "true");
      }
    });

    item.appendChild(button);
    item.appendChild(panel);
    accordion.appendChild(item);
  });

  /* ================= render: filmografi ================= */

  var filterBar = document.getElementById("filterBar");
  var filterCount = document.getElementById("filterCount");
  var filmGrid = document.getElementById("filmGrid");
  var filmCards = [];

  function badgesFor(film) {
    var badges = el("div", "film-badges");
    badges.appendChild(el("span", "badge", String(film.year)));
    badges.appendChild(el("span", "badge", "Film pendek"));
    if (film.commissionedBy) {
      badges.appendChild(el("span", "badge badge-commissioned", "Commissioned project"));
    }
    return badges;
  }

  data.films.forEach(function (film, i) {
    var card = el("button", "film-card reveal");
    card.type = "button";
    card.dataset.categories = film.categories.join(" ");
    card.setAttribute("aria-haspopup", "dialog");
    card.setAttribute("aria-label", "Lihat detail film " + film.title + " (" + film.year + ")");
    stagger(card, i % 2, 0.14);

    var panel = el("div", "film-panel");
    var panelInner = el("div", "film-panel-inner");
    if (film.image) {
      panel.classList.add("has-photo");
      var img = document.createElement("img");
      img.src = film.image;
      img.alt = "Dokumentasi produksi " + film.title;
      img.loading = "lazy";
      panelInner.appendChild(img);
    } else {
      panelInner.appendChild(el("div", "film-panel-stripes"));
      panelInner.appendChild(el("div", "film-panel-holes left"));
      panelInner.appendChild(el("div", "film-panel-holes right"));
      panelInner.appendChild(el("span", "film-panel-year", String(film.year)));
    }
    panel.appendChild(panelInner);

    var meta = el("div", "film-panel-meta");
    meta.appendChild(el("span", null, film.scene + " — " + film.setting));
    meta.appendChild(el("span", null, film.productionHouse));
    panel.appendChild(meta);
    panel.appendChild(el("h3", "film-panel-title", film.title));
    card.appendChild(panel);

    var body = el("div", "film-card-body");
    body.appendChild(badgesFor(film));
    body.appendChild(el("p", "film-role", film.role));
    body.appendChild(el("p", "film-synopsis", film.shortSynopsis || film.synopsis));
    var footer = el("div", "film-card-footer");
    footer.appendChild(
      el("span", null, film.commissionedBy ? "Commissioned by " + film.commissionedBy : film.productionHouse)
    );
    footer.appendChild(el("span", "film-open", "Detail →"));
    body.appendChild(footer);
    card.appendChild(body);

    card.addEventListener("click", function () {
      openModal(film, card);
    });

    filmGrid.appendChild(card);
    filmCards.push(card);
  });

  function applyFilter(filterId, animate) {
    var visible = 0;
    filmCards.forEach(function (card) {
      var show =
        filterId === "semua" ||
        card.dataset.categories.split(" ").indexOf(filterId) !== -1;
      card.classList.toggle("hidden-card", !show);
      card.classList.remove("pop-in");
      if (show) {
        card.style.setProperty("--card-i", visible);
        // Paksa reflow agar animasi pop bisa diputar ulang.
        void card.offsetWidth;
        if (animate && !reducedMotion) card.classList.add("pop-in");
        if (animate) card.classList.add("is-visible");
        visible++;
      }
    });
    filterCount.textContent = visible + " dari " + data.films.length + " film";
  }

  data.filters.forEach(function (filter, i) {
    var btn = el("button", "filter-btn" + (i === 0 ? " active" : ""), filter.label);
    btn.type = "button";
    btn.setAttribute("aria-pressed", i === 0 ? "true" : "false");
    btn.addEventListener("click", function () {
      filterBar.querySelectorAll(".filter-btn").forEach(function (other) {
        other.classList.remove("active");
        other.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      applyFilter(filter.id, true);
    });
    filterBar.appendChild(btn);
  });
  applyFilter("semua");

  /* ================= render: timeline ================= */

  var timelineList = document.getElementById("timelineList");
  data.timeline.forEach(function (item, i) {
    var li = el("li", "timeline-item reveal from-right");
    stagger(li, i, 0.08);
    li.appendChild(el("span", "timeline-dot"));
    li.appendChild(el("p", "timeline-year", item.year));
    var content = el("div", "timeline-content");
    content.appendChild(el("h3", null, item.title));
    content.appendChild(el("p", null, item.description));
    li.appendChild(content);
    timelineList.appendChild(li);
  });

  /* ================= render: festival ================= */

  var editionChips = document.getElementById("editionChips");
  data.festival.editions.forEach(function (year) {
    editionChips.appendChild(el("li", null, String(year)));
  });
  document.getElementById("festivalIntro").textContent = data.festival.intro;

  var festivalGrid = document.getElementById("festivalGrid");
  data.festival.areas.forEach(function (area, i) {
    var card = el("article", "festival-card reveal");
    stagger(card, i, 0.14);
    card.appendChild(el("h3", null, area.title));
    var list = el("ul");
    area.items.forEach(function (text) {
      list.appendChild(el("li", null, text));
    });
    card.appendChild(list);
    festivalGrid.appendChild(card);
  });

  /* ================= render: proses ================= */

  var processGrid = document.getElementById("processGrid");
  data.process.forEach(function (step, i) {
    var card = el("li", "process-card reveal");
    stagger(card, i, 0.11);
    card.appendChild(el("p", "process-step", step.step));
    card.appendChild(el("h3", null, step.title));
    card.appendChild(el("p", null, step.description));
    processGrid.appendChild(card);
  });

  /* ================= judul section per kata ================= */

  document.querySelectorAll(".section-title").forEach(function (title) {
    var lines = title.innerHTML.split(/<br\s*\/?>/i);
    title.innerHTML = "";
    var wordIndex = 0;
    lines.forEach(function (line, lineIndex) {
      line.trim().split(/\s+/).forEach(function (word) {
        if (!word) return;
        var wrap = el("span", "word");
        var inner = el("span", null, word);
        inner.style.setProperty("--word-i", wordIndex++);
        wrap.appendChild(inner);
        title.appendChild(wrap);
        title.appendChild(document.createTextNode(" "));
      });
      if (lineIndex < lines.length - 1) title.appendChild(document.createElement("br"));
    });
  });

  /* ================= modal detail film ================= */

  var backdrop = document.getElementById("modalBackdrop");
  var modalPanel = document.getElementById("modalPanel");
  var modalScroll = document.getElementById("modalScroll");
  var modalClose = document.getElementById("modalClose");
  var lastFocused = null;
  var backgroundEls = Array.prototype.slice.call(
    document.querySelectorAll(
      ".skip-link, .progress-bar, .site-header, .scene-indicator, main, .site-footer"
    )
  );
  function setBackgroundInert(inert) {
    backgroundEls.forEach(function (node) {
      node.inert = inert;
    });
  }

  function credit(label, value) {
    var wrap = el("div", "credit");
    wrap.appendChild(el("dt", null, label));
    wrap.appendChild(el("dd", null, value));
    return wrap;
  }

  function openModal(film, trigger) {
    lastFocused = trigger || document.activeElement;

    document.getElementById("modalScene").textContent =
      film.scene + " — " + film.setting;
    document.getElementById("modalTitle").textContent = film.title;
    document.getElementById("modalRole").textContent = film.role;

    var badges = document.getElementById("modalBadges");
    badges.innerHTML = "";
    badges.appendChild(el("span", "badge", String(film.year)));
    badges.appendChild(el("span", "badge", "Film pendek"));
    if (film.commissionedBy) {
      badges.appendChild(el("span", "badge badge-commissioned", "Commissioned project"));
    }

    var credits = document.getElementById("modalCredits");
    credits.innerHTML = "";
    credits.appendChild(credit("Peran saya", film.role));
    credits.appendChild(credit("Rumah produksi", film.productionHouse));
    credits.appendChild(credit("Tahun produksi", String(film.year)));
    if (film.commissionedBy) {
      credits.appendChild(credit("Commissioned by", film.commissionedBy));
    }

    document.getElementById("modalSynopsis").textContent = film.synopsis;

    var contributions = document.getElementById("modalContributions");
    contributions.innerHTML = "";
    film.contributions.forEach(function (text) {
      contributions.appendChild(el("li", null, text));
    });

    var galleryWrap = document.getElementById("modalGalleryWrap");
    var gallery = document.getElementById("modalGallery");
    gallery.innerHTML = "";
    if (film.gallery && film.gallery.length) {
      galleryWrap.hidden = false;
      film.gallery.forEach(function (photo) {
        var figure = el("figure", "gallery-item");
        var btn = el("button", "gallery-btn");
        btn.type = "button";
        btn.setAttribute("aria-label", "Lihat besar: " + photo.caption);
        var gimg = document.createElement("img");
        gimg.src = photo.src;
        gimg.alt = photo.caption;
        gimg.loading = "lazy";
        btn.appendChild(gimg);
        btn.addEventListener("click", function () {
          openLightbox(photo, btn);
        });
        figure.appendChild(btn);
        figure.appendChild(el("figcaption", null, photo.caption));
        gallery.appendChild(figure);
      });
    } else {
      galleryWrap.hidden = true;
    }

    var actions = document.getElementById("modalActions");
    actions.innerHTML = "";
    if (film.trailerUrl) {
      var trailer = el("a", "btn btn-ghost", "Tonton Trailer");
      trailer.href = film.trailerUrl;
      trailer.target = "_blank";
      trailer.rel = "noopener noreferrer";
      actions.appendChild(trailer);
    }
    if (film.teaserUrl) {
      var teaser = el("a", "btn btn-ghost", "Tonton Teaser");
      teaser.href = film.teaserUrl;
      teaser.target = "_blank";
      teaser.rel = "noopener noreferrer";
      actions.appendChild(teaser);
    }
    if (Array.isArray(film.btsUrls)) {
      film.btsUrls.forEach(function (bts) {
        if (!bts || !bts.url) return;
        var btsLink = el("a", "btn btn-ghost", bts.label || "Video BTS");
        btsLink.href = bts.url;
        btsLink.target = "_blank";
        btsLink.rel = "noopener noreferrer";
        actions.appendChild(btsLink);
      });
    }
    if (film.watchUrl) {
      var watch = el("a", "btn btn-primary", film.watchLabel || "Tonton Filmnya");
      watch.href = film.watchUrl;
      watch.target = "_blank";
      watch.rel = "noopener noreferrer";
      actions.appendChild(watch);
    }
    var back = el("button", "btn btn-ghost", "Kembali ke Filmografi");
    back.type = "button";
    back.addEventListener("click", closeModal);
    actions.appendChild(back);

    backdrop.hidden = false;
    modalScroll.scrollTop = 0;
    document.body.classList.add("modal-open");
    setBackgroundInert(true);
    stopScrollLoop();
    requestAnimationFrame(function () {
      backdrop.classList.add("open");
      modalClose.focus();
    });
  }

  function closeModal() {
    backdrop.classList.remove("open");
    document.body.classList.remove("modal-open");
    setBackgroundInert(false);
    requestScrollFrame();
    window.setTimeout(function () {
      backdrop.hidden = true;
    }, reducedMotion ? 0 : 360);
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lightboxClose = document.getElementById("lightboxClose");
  var lightboxTrigger = null;
  function openLightbox(photo, trigger) {
    lightboxTrigger = trigger || null;
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.caption;
    lightboxCaption.textContent = photo.caption;
    lightbox.hidden = false;
    requestAnimationFrame(function () {
      lightbox.classList.add("open");
      lightboxClose.focus();
    });
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.hidden = true;
    lightboxImg.removeAttribute("src");
    if (lightboxTrigger && lightboxTrigger.focus) lightboxTrigger.focus();
  }
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) closeLightbox();
  });

  modalClose.addEventListener("click", closeModal);
  backdrop.addEventListener("click", function (event) {
    if (event.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", function (event) {
    if (!lightbox.hidden) {
      if (event.key === "Escape") closeLightbox();
      return;
    }
    if (backdrop.hidden) return;
    if (event.key === "Escape") {
      closeModal();
      return;
    }
    if (event.key === "Tab") {
      // Jaga fokus tetap di dalam modal.
      var focusables = modalPanel.querySelectorAll(
        'a[href], button:not([disabled])'
      );
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* ================= navigasi mobile ================= */

  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");
  navToggle.addEventListener("click", function () {
    var open = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
  });
  siteNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ================= timecode ================= */

  var timecodeEl = document.getElementById("timecode");
  var tcStart = performance.now();
  function pad(n) {
    return String(n).padStart(2, "0");
  }
  function tickTimecode() {
    var elapsed = performance.now() - tcStart;
    var frames = Math.floor((elapsed / 1000) * 24) % 24;
    var seconds = Math.floor(elapsed / 1000) % 60;
    var minutes = Math.floor(elapsed / 60000) % 60;
    var hours = Math.floor(elapsed / 3600000) % 24;
    timecodeEl.textContent =
      pad(hours) + ":" + pad(minutes) + ":" + pad(seconds) + ":" + pad(frames);
  }
  var heroVisible = true;
  tickTimecode();
  window.setInterval(function () {
    if (document.hidden || !heroVisible || !backdrop.hidden) return;
    tickTimecode();
  }, reducedMotion ? 1000 : 42);

  /* ================= reveal on scroll ================= */

  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var node = entry.target;
          node.classList.add("is-visible");
          revealObserver.unobserve(node);
          var delay = parseFloat(node.style.getPropertyValue("--reveal-delay")) || 0;
          window.setTimeout(function () {
            node.classList.add("settled");
          }, reducedMotion ? 0 : 950 + delay * 1000);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
  );
  document
    .querySelectorAll(".reveal, .section-head, .closing-inner")
    .forEach(function (node) {
      revealObserver.observe(node);
    });

  /* ================= count-up statistik ================= */

  var statsDone = false;
  function runCountUp() {
    if (statsDone) return;
    statsDone = true;
    statsBox.querySelectorAll(".stat-number").forEach(function (node) {
      var target = parseInt(node.dataset.count, 10);
      if (node.dataset.plain || reducedMotion) {
        node.textContent = String(target);
        return;
      }
      var duration = 1300;
      var start = performance.now();
      function step(now) {
        var progress = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        node.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }
  new IntersectionObserver(
    function (entries, observer) {
      if (entries[0].isIntersecting) {
        runCountUp();
        observer.disconnect();
      }
    },
    { threshold: 0.35 }
  ).observe(statsBox);

  /* ================= mesin animasi scroll =================
   * Loop rAF hanya berjalan saat ada yang bergerak: scroll/smoothing
   * belum stabil, atau marquee terlihat. Berhenti saat halaman diam,
   * tab tersembunyi, atau modal terbuka.
   */

  var progressFill = document.getElementById("progressFill");
  var sceneLabel = document.getElementById("sceneLabel");
  var scenePercent = document.getElementById("scenePercent");
  var heroTitle = document.getElementById("heroTitle");
  var heroGrid = document.querySelector(".hero-grid");
  var heroStrips = document.querySelectorAll(".hero .filmstrip");
  var heroSection = document.querySelector(".hero");
  var marqueeSection = document.querySelector(".marquee");
  var festivalStripes = document.querySelector(".festival-stripes");
  var timeline = document.getElementById("timeline");
  var timelineFill = document.getElementById("timelineFill");
  var timelineItems = Array.prototype.slice.call(
    document.querySelectorAll(".timeline-item")
  );
  var scenes = Array.prototype.slice.call(document.querySelectorAll("[data-scene]"));
  var navLinks = {};
  siteNav.querySelectorAll("a[data-nav]").forEach(function (link) {
    navLinks[link.dataset.nav] = link;
  });

  var marqueeX = 0;
  var marqueeVelocity = 0;
  var marqueeHalfWidth = 0;
  var marqueeVisible = false;
  var lastScrollY = window.scrollY;
  var smoothScrollY = window.scrollY;
  var rafId = null;
  var lastPercentText = "";
  var lastSceneText = "";
  var lastNavKey = null;

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function requestScrollFrame() {
    if (rafId !== null || document.hidden || !backdrop.hidden) return;
    rafId = requestAnimationFrame(scrollFrame);
  }

  function stopScrollLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function scrollFrame() {
    rafId = null;
    if (document.hidden || !backdrop.hidden) return;

    var scrollY = window.scrollY;
    var delta = scrollY - lastScrollY;
    lastScrollY = scrollY;
    // Redaman agar gerakan terasa sinematik, bukan kaku mengikuti roda mouse.
    smoothScrollY += (scrollY - smoothScrollY) * 0.14;
    var smoothing = Math.abs(scrollY - smoothScrollY) >= 0.05;
    if (!smoothing) smoothScrollY = scrollY;

    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var progress = docHeight > 0 ? clamp(scrollY / docHeight, 0, 1) : 0;
    progressFill.style.transform = "scaleX(" + progress.toFixed(4) + ")";
    var percentText = Math.round(progress * 100) + "%";
    if (percentText !== lastPercentText) {
      lastPercentText = percentText;
      scenePercent.textContent = percentText;
    }

    // Label scene + tautan nav aktif mengikuti posisi halaman.
    var probe = scrollY + window.innerHeight * 0.42;
    var currentScene = scenes[0];
    scenes.forEach(function (scene) {
      if (scene.offsetTop <= probe) currentScene = scene;
    });
    if (currentScene && currentScene.dataset.scene !== lastSceneText) {
      lastSceneText = currentScene.dataset.scene;
      sceneLabel.textContent = lastSceneText;
      var navKey = navLinks[currentScene.id] ? currentScene.id : null;
      if (navKey !== lastNavKey) {
        lastNavKey = navKey;
        Object.keys(navLinks).forEach(function (key) {
          var isActive = key === navKey;
          navLinks[key].classList.toggle("active", isActive);
          if (isActive) {
            navLinks[key].setAttribute("aria-current", "true");
          } else {
            navLinks[key].removeAttribute("aria-current");
          }
        });
      }
    }

    if (!reducedMotion) {
      if (heroVisible || smoothing) {
        // Parallax hero berlapis.
        var heroProgress = clamp(smoothScrollY / window.innerHeight, 0, 1);
        heroTitle.style.transform =
          "translateY(" + heroProgress * 90 + "px) scale(" + (1 - heroProgress * 0.07) + ")";
        heroTitle.style.opacity = String(1 - heroProgress * 0.55);
        heroGrid.style.transform = "translateY(" + smoothScrollY * 0.22 + "px)";
        heroStrips.forEach(function (strip, i) {
          strip.style.transform =
            "translateY(" + smoothScrollY * (i === 0 ? -0.1 : 0.14) + "px)";
        });
      }

      if (marqueeVisible) {
        // Marquee: jalan sendiri, bereaksi arah + kecepatan scroll.
        marqueeVelocity += (clamp(delta, -60, 60) * 0.55 - marqueeVelocity) * 0.08;
        marqueeX -= 0.65 + marqueeVelocity;
        if (marqueeHalfWidth > 0) {
          if (marqueeX <= -marqueeHalfWidth) marqueeX += marqueeHalfWidth;
          if (marqueeX > 0) marqueeX -= marqueeHalfWidth;
        }
        marqueeTrack.style.transform = "translateX(" + marqueeX.toFixed(1) + "px)";
      }

      // Panel kartu film parallax di dalam kartunya.
      filmCards.forEach(function (card) {
        if (card.classList.contains("hidden-card")) return;
        var rect = card.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        var centerOffset =
          (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
        var inner = card.querySelector(".film-panel-inner");
        if (inner) {
          inner.style.transform = "translateY(" + centerOffset * -34 + "px)";
        }
      });

      // Garis miring festival bergerak halus.
      if (festivalStripes) {
        var festRect = festivalStripes.parentElement.getBoundingClientRect();
        if (festRect.bottom > 0 && festRect.top < window.innerHeight) {
          festivalStripes.style.transform =
            "translateX(" + (festRect.top * -0.06) + "px)";
        }
      }
    }

    // Timeline terisi mengikuti progres + titik tahun menyala.
    var tlRect = timeline.getBoundingClientRect();
    var tlProgress = clamp(
      (window.innerHeight * 0.72 - tlRect.top) / Math.max(tlRect.height, 1),
      0,
      1
    );
    timelineFill.style.transform = "scaleY(" + tlProgress.toFixed(4) + ")";
    timelineItems.forEach(function (item) {
      var itemRect = item.getBoundingClientRect();
      item.classList.toggle("lit", itemRect.top < window.innerHeight * 0.72);
    });

    // Lanjut hanya bila masih ada gerakan: smoothing belum stabil
    // atau marquee sedang terlihat.
    if (smoothing || (!reducedMotion && marqueeVisible)) {
      requestScrollFrame();
    }
  }

  function measureMarquee() {
    marqueeHalfWidth = marqueeTrack.scrollWidth / 2;
  }
  measureMarquee();
  window.addEventListener("load", function () {
    measureMarquee();
    requestScrollFrame();
  });
  window.addEventListener("scroll", requestScrollFrame, { passive: true });
  window.addEventListener("resize", function () {
    measureMarquee();
    requestScrollFrame();
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stopScrollLoop();
    } else {
      lastScrollY = window.scrollY;
      requestScrollFrame();
    }
  });

  // Jeda timecode/parallax hero dan marquee saat di luar viewport.
  new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.target === heroSection) heroVisible = entry.isIntersecting;
        if (entry.target === marqueeSection) marqueeVisible = entry.isIntersecting;
      });
      requestScrollFrame();
    },
    { threshold: 0 }
  ).observe(heroSection);
  new IntersectionObserver(
    function (entries) {
      marqueeVisible = entries[0].isIntersecting;
      requestScrollFrame();
    },
    { threshold: 0 }
  ).observe(marqueeSection);

  requestScrollFrame();
  window.__portfolioReady = true;
})();
