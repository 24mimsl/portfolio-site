/* Builds the page from js/content.js. You do not need to edit this file. */
(function () {
  "use strict";
  var S = window.SITE_CONTENT;
  if (!S) { document.body.textContent = "Could not load js/content.js"; return; }

  var $ = function (id) { return document.getElementById(id); };
  function make(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* ----- photos: use the smaller WebP copies listed in js/images.js -----
     setPhoto(img, "images/x.jpg")            the browser picks the size that fits the screen
     setPhoto(img, "images/x.jpg", "100vw")   ...when the photo is shown wider than about 60% of the window
     photoUrl("images/x.jpg")                 one full-size copy, for backgrounds and images shown at their own size
     Phones ask for 67vw, not 100vw: their screens are so dense that the extra pixels cannot be seen.
     Photos that aren't in the list load as they are. */
  var PHOTOS = window.SITE_IMAGES || {};
  function copyOf(src, w) { return src.replace(/^images\//, "images/web/").replace(/\.\w+$/, "-" + w + ".webp"); }
  function photoUrl(src) {
    var p = PHOTOS[src];
    return p && p[1].indexOf(p[0]) >= 0 ? copyOf(src, p[0]) : src;
  }
  function setPhoto(img, src, desktop) {
    var p = PHOTOS[src];
    if (p) {
      var set = p[1].map(function (w) { return copyOf(src, w) + " " + w + "w"; });
      if (p[1].indexOf(p[0]) < 0) set.push(src + " " + p[0] + "w");
      img.sizes = "(max-width: 760px) 67vw, " + (desktop || "60vw");
      img.srcset = set.join(", ");
    }
    img.src = src;
  }

  // true when the visitor's device asks for less motion
  function calm() { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }

  /* ----- header, nav, footer ----- */
  document.title = S.name + (S.role ? " — " + S.role : "");
  $("logo").src = S.logo;
  $("brandName").textContent = S.name;
  $("brand").setAttribute("aria-label", S.name + ", home");
  $("openContact").textContent = S.contactButtonLabel || "Contact";
  $("footer").textContent = S.footer || "";

  var navButtons = S.nav.map(function (item) {
    var b = make("button", null, item.label);
    b.dataset.page = item.page;
    b.addEventListener("click", function () { location.hash = item.page; });
    $("nav").appendChild(b);
    return b;
  });

  // the line under the current page's button; it slides across when the page changes
  var navLine = make("span", "nav-line");
  navLine.setAttribute("aria-hidden", "true");
  $("nav").appendChild(navLine);
  function moveNavLine(slide) {
    var b = $("nav").querySelector('[aria-current="page"]');
    if (!b) return;
    var pad = parseFloat(getComputedStyle(b).paddingLeft);
    navLine.style.transition = slide ? "" : "none";
    navLine.style.transform = "translateX(" + (b.offsetLeft + pad) + "px) scaleX(" + (b.offsetWidth - pad * 2) / 100 + ")";
    if (!slide) { navLine.getBoundingClientRect(); navLine.style.transition = ""; }
  }
  // keep it lined up when the font arrives or the window changes size
  window.addEventListener("resize", function () { moveNavLine(false); });
  if ("ResizeObserver" in window) {
    var navSize = new ResizeObserver(function () { moveNavLine(false); });
    navButtons.forEach(function (b) { navSize.observe(b); });
  }

  /* ----- home ----- */
  var H = S.home;
  // headline can be one string or a list of lines
  [].concat(H.headline).forEach(function (line, i, all) {
    var last = all.length > 1 && i === all.length - 1;
    var span = make("span", last ? "hl-line hl-statement" : "hl-line");
    var plus = !last && /^\+\s*/.exec(line);
    if (plus) {
      // a leading "+" is shown in the logo red
      span.appendChild(make("span", "hl-plus", "+"));
      span.appendChild(document.createTextNode(" " + line.slice(plus[0].length)));
    } else span.textContent = line;
    $("headline").appendChild(span);
  });
  setPhoto($("portrait"), H.portrait, "30vw");
  $("portrait").alt = H.portraitAlt || "";
  $("intro").textContent = H.intro;
  if (H.backgroundSketches) $("sketches").style.backgroundImage = "url('" + photoUrl(H.backgroundSketches) + "')";
  $("aboutTitle").textContent = H.aboutTitle;
  if (H.aboutSubheading && H.aboutSubheading.length) {
    var sub = make("ul", "about-sub");
    H.aboutSubheading.forEach(function (t) { sub.appendChild(make("li", null, t)); });
    $("aboutTitle").insertAdjacentElement("afterend", sub);
  }
  H.about.forEach(function (t) { $("aboutText").appendChild(make("p", null, t)); });
  if (H.resumeFile) {
    var cv = make("a", "resume-btn", H.resumeLabel || "View my resume");
    cv.href = H.resumeFile; cv.target = "_blank"; cv.rel = "noopener";
    $("aboutText").appendChild(cv);
  }
  $("toolsTitle").textContent = H.toolsTitle;
  H.tools.forEach(function (g) {
    var wrap = make("div", "tool-group");
    wrap.appendChild(make("h3", null, g.group));
    var chips = make("div", "chips");
    g.items.forEach(function (t) { chips.appendChild(make("span", "chip", t)); });
    wrap.appendChild(chips);
    $("toolsList").appendChild(wrap);
  });
  var E = H.education;
  if (E) {
    $("educationTitle").textContent = E.title;
    E.items.forEach(function (ed) {
      var item = make("div", "edu-item");
      item.appendChild(make("h3", null, ed.school));
      if (ed.degree) item.appendChild(make("p", null, ed.degree));
      if (ed.minor) item.appendChild(make("p", null, ed.minor));
      if (ed.coursework) item.appendChild(make("p", null, ed.coursework));
      var meta = [ed.location, ed.dates].filter(Boolean).join(" · ");
      if (meta) item.appendChild(make("p", "dates", meta));
      $("educationList").appendChild(item);
    });
  }
  var CE = H.certifications;
  if (CE) {
    $("certificationsTitle").textContent = CE.title;
    CE.items.forEach(function (c) {
      var item = make("div", "edu-item");
      item.appendChild(make("h3", null, c.name));
      if (c.details) item.appendChild(make("p", null, c.details));
      if (c.dates) item.appendChild(make("p", "dates", c.dates));
      $("certificationsList").appendChild(item);
    });
  } else {
    $("certificationsBlock").hidden = true;
  }

  /* ----- animated covers (js/covers.js): play when scrolled into view, replay on hover ----- */
  function animateCover(svg, card) {
    var busy = false;
    function play() {
      if (busy) return;
      busy = true;
      svg.classList.remove("run");
      void svg.getBoundingClientRect(); // restart the CSS animations
      svg.classList.add("run");
      var anims = svg.getAnimations ? svg.getAnimations({ subtree: true }) : [];
      Promise.all(anims.map(function (a) { return a.finished; }))
        .then(function () { busy = false; }, function () { busy = false; });
    }
    if (!("IntersectionObserver" in window)) { play(); return; }
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) play();
        else if (!busy) svg.classList.remove("run"); // reset so it plays again next time
      });
    }, { threshold: 0.4 }).observe(svg);
    card.addEventListener("mouseenter", play);
  }

  /* ----- works ----- */
  var W = S.works;
  $("worksTitle").textContent = W.title;
  var labelFor = {};
  W.categories.forEach(function (c) { labelFor[c.id] = c.label; });

  // hidden: true in content.js keeps a project, case-study section, or image row in the file but off the site
  function shown(x) { return !x.hidden; }
  W.projects = W.projects.filter(shown);
  W.projects.forEach(function (p) {
    if (p.caseStudy && p.caseStudy.sections) p.caseStudy.sections = p.caseStudy.sections.filter(shown);
  });

  var subHeads = [];   // grey panels like "CAD Work" that group projects within a category
  var subGroup = null;
  var cards = W.projects.map(function (p, idx) {
    var prev = W.projects[idx - 1];
    if (!p.subcategory) subGroup = null;
    else if (!(prev && prev.category === p.category && prev.subcategory === p.subcategory)) {
      subGroup = make("div", "works-group");
      subGroup.dataset.category = p.category;
      subGroup.appendChild(make("h2", "works-sub", p.subcategory));
      $("grid").appendChild(subGroup);
      subHeads.push(subGroup);
    }
    if (p.placeholder) {
      // slim "more coming soon" row: no image, no link
      var more = make("div", "works-more");
      more.dataset.category = p.category;
      var mt = make("div");
      mt.appendChild(make("h2", null, p.title));
      if (p.description) mt.appendChild(make("p", null, p.description));
      more.appendChild(mt);
      (subGroup || $("grid")).appendChild(more);
      return more;
    }
    var fig = make("figure", "work");
    fig.dataset.category = p.category;
    if (p.caseStudy && p.caseStudy.theme) fig.dataset.theme = p.caseStudy.theme;   // project theme (cards use the shared site font; project fonts stay in the case-study hero)
    var thumb = make("div", "thumb");
    var cover = p.cover && window.SITE_COVERS && window.SITE_COVERS[p.cover];
    if (cover) {
      thumb.className = "thumb cover";
      thumb.innerHTML = cover;
      animateCover(thumb.firstElementChild, fig);
    } else if (p.image) {
      var img = make("img");
      setPhoto(img, p.image); img.alt = p.imageAlt || p.title; img.loading = "lazy";
      if (p.imagePosition) img.style.objectPosition = p.imagePosition;
      if (p.imageFit === "contain") {
        // whole photo shown, with a blurred copy filling the empty sides
        thumb.className += " fit-contain";
        if (p.imageBackground) thumb.style.background = p.imageBackground;   // solid color instead of the blur
        else {
          var fill = make("span", "thumb-fill");
          fill.style.backgroundImage = "url(\"" + photoUrl(p.image) + "\")";
          thumb.appendChild(fill);
        }
      }
      thumb.appendChild(img);
    } else {
      thumb.className = "thumb empty";
      thumb.textContent = "Add an image";
    }
    if (p.comingSoon) {
      // covers the image and leaves the card without a link
      fig.className += " soon";
      var badge = make("span", "soon-badge", W.comingSoonLabel || "Coming soon");
      thumb.appendChild(badge);
    }
    fig.appendChild(thumb);
    fig.appendChild(make("h2", null, p.title));
    fig.appendChild(make("p", "kind", labelFor[p.category] || p.category));
    fig.appendChild(make("p", null, p.description));
    if (p.comingSoon) {
      // no link while the project is in progress
    } else if (p.caseStudy && p.caseStudy.id) {
      var cs = make("a", "more", W.caseStudyLabel || "View case study");
      cs.href = "#works/" + p.caseStudy.id;
      fig.appendChild(cs);
    } else if (p.link) {
      var a = make("a", "more", W.linkLabel || "View project");
      a.href = p.link; a.target = "_blank"; a.rel = "noopener";
      fig.appendChild(a);
    }
    (subGroup || $("grid")).appendChild(fig);
    return fig;
  });

  var filterButtons = W.categories.concat([{ id: "all", label: W.allLabel || "All" }]).map(function (c) {   // "All" sits last
    var b = make("button", null, c.label);
    b.type = "button";
    b.addEventListener("click", function () { selectFilter(c.id); });
    b.dataset.id = c.id;
    $("filters").appendChild(b);
    return b;
  });
  function selectFilter(id) {
    filterButtons.forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.id === id ? "true" : "false"); });
    cards.forEach(function (f) { f.hidden = !(id === "all" || f.dataset.category === id); });
    subHeads.forEach(function (h) { h.hidden = !(id === "all" || h.dataset.category === id); });
  }
  selectFilter(W.defaultCategory || "all");   // which filter is selected when the page opens

  /* ----- case study pages (#works/<id>) ----- */
  var caseById = {};
  // projects marked comingSoon get no page, so #works/<id> falls back to the works grid
  W.projects.forEach(function (p) { if (p.caseStudy && p.caseStudy.id && !p.comingSoon) caseById[p.caseStudy.id] = p; });

  /* ----- home: "Selected work" under the headline (home.featured in content.js) ----- */
  (function () {
    var picks = (H.featured || []).map(function (id) { return caseById[id]; }).filter(Boolean);
    if (!picks.length) return;
    var box = $("featured");
    var head = make("div", "featured-head");
    var h = make("h2", null, H.featuredTitle || "Selected work");
    h.id = "featuredTitle";
    head.appendChild(h);
    var all = make("a", "featured-all", (H.featuredLinkLabel || "All works") + " →");
    all.href = "#works";
    head.appendChild(all);
    box.appendChild(head);
    var grid = make("div", "featured-grid n" + picks.length);
    picks.forEach(function (p, i) {
      var a = make("a", "feat" + (i === 0 ? " lead" : ""));
      a.href = "#works/" + p.caseStudy.id;
      var frame = make("div", "feat-frame");
      if (p.imageFit === "contain") {
        frame.className += " contain";
        if (p.imageBackground) frame.style.background = p.imageBackground;
      }
      var img = make("img");
      // featuredImage: optional still for this home grid (e.g. for cards that use an animated cover)
      setPhoto(img, p.featuredImage || p.image); img.alt = p.featuredImageAlt || p.imageAlt || p.title; img.loading = i === 0 ? "eager" : "lazy";
      if (p.imagePosition) img.style.objectPosition = p.imagePosition;
      frame.appendChild(img);
      a.appendChild(frame);
      var cap = make("div", "feat-cap");
      cap.appendChild(make("h3", null, p.title));
      var csub = (p.caseStudy.hero && p.caseStudy.hero.subtitle) || p.caseStudy.subtitle;
      cap.appendChild(make("p", null, csub || labelFor[p.category] || p.category));
      a.appendChild(cap);
      grid.appendChild(a);
    });
    box.appendChild(grid);
    box.hidden = false;
  })();

  // Empty text shows a grey hint so unfinished spots are easy to find.
  function textOr(tag, text, hint) {
    var e = make(tag, null, text || hint);
    if (!text) e.className = "placeholder";
    return e;
  }
  function picture(src, alt, hint) {
    var box = make("div", "thumb cs-img");
    if (src) {
      var img = make("img");
      setPhoto(img, src); img.alt = alt || ""; img.loading = "lazy";
      box.appendChild(img);
    } else {
      box.className = "thumb cs-img empty";
      box.textContent = hint || "Add an image";
    }
    return box;
  }
  function cardGrid(items, hint, numbered) {
    var grid = make("div", "cs-cards");
    (items || []).forEach(function (it, i) {
      var card = make("div", "cs-card");
      if (it.image !== undefined) card.appendChild(picture(it.image, it.imageAlt));
      if (numbered) card.appendChild(make("p", "card-num", (i < 9 ? "0" : "") + (i + 1)));
      card.appendChild(make("h3", null, it.title));
      if (it.list) {
        var ul = make("ul");
        it.list.forEach(function (t) { ul.appendChild(make("li", null, t)); });
        card.appendChild(ul);
      } else {
        card.appendChild(textOr("p", it.text, hint));
      }
      grid.appendChild(card);
    });
    return grid;
  }

  // Image with numbered dots; pointing at (or tapping) a dot spotlights that spot and explains it in the panel.
  function hotspotFigure(s) {
    var H = s.hotspots, wrap = make("div", "cs-hotspots"), stage = make("div", "hs-stage");
    var img = make("img");
    setPhoto(img, s.image); img.alt = s.imageAlt || ""; img.loading = "lazy";
    stage.appendChild(img);
    var spot = make("div", "hs-spot");
    spot.setAttribute("aria-hidden", "true");
    stage.appendChild(spot);

    var panel = make("div", "hs-panel"), label = make("p", "cs-label"), title = make("h3"), text = make("p"), hint = make("p", "hs-hint", H.hint);
    panel.setAttribute("aria-live", "polite");
    panel.appendChild(label); panel.appendChild(title); panel.appendChild(text);
    if (H.hint) panel.appendChild(hint);

    var current = -1;
    function show(i) {
      if (i === current) return;
      current = i;
      var p = H.points[i];
      wrap.classList.toggle("active", !!p);
      label.textContent = p ? "0" + (i + 1) + " / 0" + H.points.length : (H.label || "");
      title.textContent = p ? p.title : H.title;
      text.textContent = p ? p.text : H.text;
      hint.hidden = !!p;
      if (p) { stage.style.setProperty("--x", p.x + "%"); stage.style.setProperty("--y", p.y + "%"); }
      dots.forEach(function (d, j) { d.setAttribute("aria-pressed", j === i ? "true" : "false"); });
      panel.classList.remove("swap");
      void panel.offsetWidth; // restart the fade-in
      panel.classList.add("swap");
    }
    var dots = H.points.map(function (p, i) {
      var b = make("button", "hs-dot", String(i + 1));
      b.type = "button";
      b.style.left = p.x + "%"; b.style.top = p.y + "%";
      b.style.setProperty("--i", i);
      b.setAttribute("aria-label", p.title);
      b.addEventListener("mouseenter", function () { show(i); });
      b.addEventListener("focus", function () { show(i); });
      b.addEventListener("click", function () { show(i); });
      stage.appendChild(b);
      return b;
    });
    show(null);

    wrap.appendChild(stage);
    wrap.appendChild(panel);
    return wrap;
  }

  // Row of screens that scrolls one slide at a time with the arrows (or swipe / arrow keys).
  function carousel(slides, label) {
    var wrap = make("div", "cs-carousel"), track = make("div", "car-track");
    track.tabIndex = 0;
    track.setAttribute("aria-label", label || "Prototype screens");
    var items = slides.map(function (sl, i) {
      var fig = make("figure", "car-slide");
      var img = make("img");
      setPhoto(img, sl.src); img.alt = sl.alt || sl.caption || ""; img.loading = "lazy";
      fig.appendChild(img);
      fig.appendChild(make("figcaption", null, (i + 1) + ". " + (sl.caption || "")));
      track.appendChild(fig);
      return fig;
    });

    var controls = make("div", "car-controls"), count = make("p", "car-count");
    count.setAttribute("aria-live", "polite");
    function arrow(cls, label, glyph, dir) {
      var b = make("button", "car-btn " + cls, glyph);
      b.type = "button";
      b.setAttribute("aria-label", label);
      b.addEventListener("click", function () { go(dir); });
      return b;
    }
    var prev = arrow("prev", "Previous screen", "←", -1), next = arrow("next", "Next screen", "→", 1);
    controls.appendChild(prev); controls.appendChild(count); controls.appendChild(next);

    function index() {
      var left = track.scrollLeft, best = 0;
      items.forEach(function (f, i) { if (Math.abs(f.offsetLeft - track.offsetLeft - left) < Math.abs(items[best].offsetLeft - track.offsetLeft - left)) best = i; });
      return best;
    }
    function go(dir) {
      var i = Math.max(0, Math.min(items.length - 1, index() + dir));
      track.scrollTo({ left: items[i].offsetLeft - track.offsetLeft, behavior: "smooth" });
    }
    function update() {
      var max = track.scrollWidth - track.clientWidth;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
      count.textContent = (index() + 1) + " / " + items.length;
    }
    track.addEventListener("scroll", function () { window.requestAnimationFrame(update); });
    track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    });
    window.addEventListener("resize", update);
    setTimeout(update, 0);

    wrap.appendChild(track);
    wrap.appendChild(controls);
    return wrap;
  }

  // Before/after wipe: drag the divider (or use arrow keys) to move between the two images.
  function compare(before, after) {
    var wrap = make("div", "cs-compare"), stage = make("div", "cmp-stage");
    function layer(im, cls) {
      var box = make("div", "cmp-layer " + cls), img = make("img");
      img.src = photoUrl(im.src); img.alt = im.alt || im.label || ""; img.loading = "lazy";
      box.appendChild(img);
      box.appendChild(make("span", "cmp-tag", im.label));
      return box;
    }
    stage.appendChild(layer(before, "before"));
    stage.appendChild(layer(after, "after"));
    var handle = make("div", "cmp-handle");
    handle.setAttribute("aria-hidden", "true");
    handle.appendChild(make("span", null, "⟷"));
    stage.appendChild(handle);

    var range = make("input", "cmp-range");
    range.type = "range"; range.min = 0; range.max = 100; range.value = 50;
    range.setAttribute("aria-label", "Slide between " + before.label + " and " + after.label);
    function set(v) { stage.style.setProperty("--pos", v + "%"); }
    range.addEventListener("input", function () { set(range.value); });
    stage.appendChild(range);
    set(50);

    // First time it scrolls into view, sweep from paper to digital and settle in the middle.
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still && "IntersectionObserver" in window) {
      set(100);
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        var t0 = null;
        (function step(t) {
          if (t0 === null) t0 = t;
          // 100 → 15 (mostly digital), then ease back to 50
          var k = Math.min(1, (t - t0) / 1600), ease = function (x) { return 1 - Math.pow(1 - x, 3); };
          var v = k < .6 ? 100 - 85 * ease(k / .6) : 15 + 35 * ease((k - .6) / .4);
          v = Math.round(v); range.value = v; set(v);
          if (k < 1) requestAnimationFrame(step);
        })(performance.now());
      }, { threshold: 0.5 });
      io.observe(stage);
    }

    wrap.appendChild(stage);
    wrap.appendChild(make("p", "cmp-hint", "Drag the divider to compare"));
    return wrap;
  }

  function renderSection(s) {
    var sec = make("section", "cs-section t-" + s.type + (s.softIntro ? " soft-intro" : "") + (s.background ? " bg-" + s.background : ""));
    var body = make("div", "cs-text");
    if (s.label) body.appendChild(make("p", "cs-label", s.label));
    if (s.title) body.appendChild(make("h2", null, s.title));   // title: "" leaves the big heading out
    (s.text || []).forEach(function (t) { body.appendChild(make("p", null, t)); });
    if (s.type === "text" && !(s.text && s.text.length) && !s.figures && !s.fullImage) body.appendChild(textOr("p", "", "Add text for this section."));
    sec.appendChild(body);

    var anim = s.cover && window.SITE_COVERS && window.SITE_COVERS[s.cover];
    if (s.figures) {
      // image + explanation rows, alternating sides
      var rows = make("div", "cs-figures");
      s.figures.filter(shown).forEach(function (f) {
        var row = make("div", "fig-row"), fig = make("figure", "fig-img" + (f.fit ? " " + f.fit : "")), txt = make("div", "fig-text");
        // one image (src) or several side by side (images: [{src, alt}])
        var pics = f.images || [{ src: f.src, alt: f.alt }];
        if (pics.length > 1) fig.className += " duo";
        pics.forEach(function (pi) {
          if (!pi.src) {   // grey "Add ..." box until the image exists
            fig.appendChild(make("div", "fig-empty", pi.hint || f.hint || "Add an image"));
            return;
          }
          var img = make("img");
          if (f.fit) img.src = photoUrl(pi.src); else setPhoto(img, pi.src); img.alt = pi.alt || ""; img.loading = "lazy";
          fig.appendChild(img);
        });
        if (f.title) txt.appendChild(make("h3", null, f.title));
        if (f.text) txt.appendChild(make("p", null, f.text));
        if (f.list) {
          var ul = make("ul");
          f.list.forEach(function (t) { ul.appendChild(make("li", null, t)); });
          txt.appendChild(ul);
        }
        // several small headed paragraphs, e.g. product features
        (f.features || []).forEach(function (ft) {
          var item = make("div", "fig-feature");
          item.appendChild(make("h4", null, ft.title));
          item.appendChild(make("p", null, ft.text));
          txt.appendChild(item);
        });
        row.appendChild(fig); row.appendChild(txt);
        rows.appendChild(row);
      });
      sec.appendChild(rows);
    }
    if (anim) {
      sec.className += " with-image";
      var box = make("div", "thumb cover cs-cover");
      box.innerHTML = anim;
      sec.appendChild(box);
      animateCover(box.firstElementChild, box);
    } else if (s.type === "text" && s.image && s.hotspots) {
      sec.appendChild(hotspotFigure(s));
    } else if (s.type === "text" && s.image !== undefined) {
      sec.className += " with-image";
      sec.appendChild(picture(s.image, s.imageAlt));
    }
    // full-width image; can follow a side image (it spans both columns)
    if (s.fullImage) {
      var full = make("figure", "cs-full" + (s.fullImageStyle ? " " + s.fullImageStyle : "")), fimg = make("img");
      if (/drawing/.test(s.fullImageStyle || "")) fimg.src = photoUrl(s.fullImage); else setPhoto(fimg, s.fullImage, "100vw"); fimg.alt = s.fullImageAlt || ""; fimg.loading = "lazy";
      full.appendChild(fimg);
      sec.appendChild(full);
    }
    if (s.type === "research") {
      sec.className += " research";
      var cols = make("div", "cs-methods");
      (s.columns || []).forEach(function (c) {
        var col = make("div");
        col.appendChild(make("h3", null, c.title));
        var ul = make("ul");
        c.items.forEach(function (t) { ul.appendChild(make("li", null, t)); });
        col.appendChild(ul);
        cols.appendChild(col);
      });
      sec.appendChild(cols);
      var q = make("div", "cs-questions");
      q.appendChild(make("h3", null, s.questionsTitle || "Key research questions"));
      var ol = make("ol");
      (s.questions || []).forEach(function (t) { ol.appendChild(textOr("li", t, "Add a research question.")); });
      q.appendChild(ol);
      sec.appendChild(q);
      sec.appendChild(cardGrid(s.insights, "Add what you learned."));
    }
    if (s.type === "carousel") {
      sec.appendChild(carousel(s.slides || [], s.ariaLabel));
      if (s.image) { var shot = picture(s.image, s.imageAlt); shot.className += " car-after"; shot.firstChild.sizes = "100vw"; sec.appendChild(shot); }
    }
    if (s.type === "compare") sec.appendChild(compare(s.before, s.after));
    if (s.type === "cards" && (s.screens || s.palette)) {
      // screens + palette on the left, cards on the right
      var split = make("div", "cs-showcase"), vis = make("div", "show-visual");
      if (s.screens) {
        var row = make("div", "show-screens");
        s.screens.forEach(function (sc) {
          var img = make("img");
          setPhoto(img, sc.src, "30vw"); img.alt = sc.alt || ""; img.loading = "lazy";
          row.appendChild(img);
        });
        vis.appendChild(row);
      }
      if (s.palette) {
        var pal = make("ul", "show-palette");
        pal.setAttribute("aria-label", "Color palette");
        s.palette.forEach(function (c) {
          var li = make("li"), sw = make("span", "swatch");
          sw.style.background = c.color;
          li.appendChild(sw);
          li.appendChild(make("b", null, c.name));
          li.appendChild(make("span", null, c.color));
          pal.appendChild(li);
        });
        vis.appendChild(pal);
      }
      split.appendChild(vis);
      split.appendChild(cardGrid(s.items, "Add a short description."));
      sec.appendChild(split);
    } else if (s.type === "cards") sec.appendChild(cardGrid(s.items, "Add a short description.", s.numbered));
    if (s.type === "journey") {
      var wrap = make("div", "cs-journey"), table = make("table"), thead = make("thead"), tbody = make("tbody");
      var head = make("tr");
      head.appendChild(make("td"));
      s.stages.forEach(function (st) { var th = make("th", null, st.stage); th.scope = "col"; head.appendChild(th); });
      thead.appendChild(head);
      s.rows.forEach(function (r) {
        var tr = make("tr"), th = make("th", null, r.label);
        th.scope = "row";
        tr.appendChild(th);
        s.stages.forEach(function (st) { tr.appendChild(textOr("td", st[r.key], "Add")); });
        tbody.appendChild(tr);
      });
      table.appendChild(thead); table.appendChild(tbody);
      wrap.appendChild(table);
      sec.appendChild(wrap);
    }
    if (s.type === "images") {
      var gal = make("div", "cs-gallery");
      (s.images || []).forEach(function (im) {
        if (!im.caption) { gal.appendChild(picture(im.src, im.alt, im.hint)); return; }
        var fig = make("figure");
        fig.appendChild(picture(im.src, im.alt, im.hint));
        fig.appendChild(make("figcaption", null, im.caption));
        gal.appendChild(fig);
      });
      sec.appendChild(gal);
      if (s.link) {
        var a = make("a", "more", s.linkLabel || "View prototype");
        a.href = s.link; a.target = "_blank"; a.rel = "noopener";
        sec.appendChild(a);
      }
    }
    // dots on a line with a short note under each (context & problems)
    if (s.type === "timeline") {
      var tl = make("ol", "cs-timeline");
      tl.style.setProperty("--n", (s.steps || []).length);
      (s.steps || []).forEach(function (st) {
        var li = make("li");
        if (st.title) li.appendChild(make("h3", null, st.title));
        li.appendChild(make("p", null, st.text));
        tl.appendChild(li);
      });
      sec.appendChild(tl);
      // slowly scrolling strip of images beside the text (marquee: [{src, caption, text}])
      if (s.marquee) {
        var row = make("div", "tl-row"), mq = make("div", "cs-marquee"), track = make("div", "mq-track");
        mq.setAttribute("role", "region");
        mq.setAttribute("aria-label", s.marqueeLabel || "Examples");
        // two copies back to back so the loop is seamless; the copy is hidden from screen readers
        [0, 1].forEach(function (copy) {
          s.marquee.forEach(function (m) {
            var fig = make("figure", "mq-item"), img = make("img");
            img.src = m.src; img.alt = copy ? "" : (m.alt || m.caption || ""); img.loading = "lazy";
            fig.appendChild(img);
            var cap = make("figcaption");
            cap.appendChild(make("b", null, m.caption));
            if (m.text) cap.appendChild(make("span", null, m.text));
            fig.appendChild(cap);
            if (copy) fig.setAttribute("aria-hidden", "true");
            track.appendChild(fig);
          });
        });
        mq.appendChild(track);
        row.appendChild(mq);
        row.appendChild(body);   // the Context & problems text moves into the row, on the right
        sec.appendChild(row);
      }
    }
    // goals in outlined boxes, beside the section text
    if (s.type === "goals") {
      var gl = make("ol", "cs-goals");
      (s.goals || []).forEach(function (g, i) {
        var li = make("li"), txt = make("div");
        txt.appendChild(make("h3", null, g.title));
        if (g.text) txt.appendChild(make("p", null, g.text));
        li.appendChild(txt);
        gl.appendChild(li);
      });
      sec.appendChild(gl);
    }
    // images in a row with arrows between their captions (sketch -> prototype -> production)
    if (s.type === "flow") {
      var fl = make("div", "cs-flow"), n = (s.steps || []).length, cols = [];
      s.steps.forEach(function (st, i) {
        var c = 2 * i + 1;
        var pic = make("div", "flow-img" + (st.fit ? " " + st.fit : "")), img = make("img");
        setPhoto(img, st.src, "40vw"); img.alt = st.alt || ""; img.loading = "lazy";
        pic.appendChild(img);
        pic.style.setProperty("--c", c);
        var cap = make("div", "flow-cap");
        cap.appendChild(make("h3", null, st.caption));
        if (st.text) cap.appendChild(make("p", null, st.text));
        cap.style.setProperty("--c", c);
        fl.appendChild(pic); fl.appendChild(cap);
        cols.push("minmax(0,1fr)");
        if (i < n - 1) {
          var ar = make("span", "flow-arrow");
          ar.setAttribute("aria-hidden", "true");
          ar.style.setProperty("--c", c + 1);
          fl.appendChild(ar);
          cols.push("clamp(36px,6vw,96px)");
        }
      });
      fl.style.setProperty("--cols", cols.join(" "));
      sec.appendChild(fl);
    }
    // final product: rounded photos side by side, short feature notes below
    if (s.type === "showcase") {
      var gridF = make("div", "cs-final");
      gridF.style.setProperty("--n", (s.images || []).length);
      (s.images || []).forEach(function (im) {
        var img = make("img");
        setPhoto(img, im.src); img.alt = im.alt || ""; img.loading = "lazy";
        if (im.position) img.style.objectPosition = im.position;
        if (im.square) img.className = "square";   // sharp corners instead of rounded
        gridF.appendChild(img);
      });
      sec.appendChild(gridF);
      if (s.notes) {
        var notes = make("div", "cs-notes");
        s.notes.forEach(function (nt) {
          var d = make("div");
          d.appendChild(make("h3", null, nt.title));
          d.appendChild(make("p", null, nt.text));
          notes.appendChild(d);
        });
        sec.appendChild(notes);
      }
    }
    // full-width photo with the title and text set on top of it
    if (s.type === "banner") {
      sec.style.backgroundImage = "linear-gradient(150deg,rgba(14,20,36,.72),rgba(14,20,36,.1) 55%), url(\"" + photoUrl(s.image) + "\")";
      if (s.position) sec.style.backgroundPosition = s.position;
      if (s.imageAlt) { sec.setAttribute("role", "img"); sec.setAttribute("aria-label", s.imageAlt + ". " + s.title); }
    }
    return sec;
  }

  // editorial header: huge faded title behind a cut-out photo, project text bottom right
  function editorialHero(p, c) {
    var hero = make("div", "ed-hero");
    var ghost = make("div", "ed-ghost");
    ghost.setAttribute("aria-hidden", "true");
    (c.ghost || p.title.toUpperCase().split(" ")).forEach(function (w) { ghost.appendChild(make("span", null, w)); });
    hero.appendChild(ghost);
    if (c.year) hero.appendChild(make("p", "ed-year", c.year));
    var img = make("img", "ed-photo");
    img.src = photoUrl(c.heroImage); img.alt = c.heroImageAlt || "";
    hero.appendChild(img);
    var intro = make("div", "ed-intro");
    intro.appendChild(make("p", "kind", labelFor[p.category] || p.category));
    intro.appendChild(make("h1", "ed-title", p.title));
    if (c.subtitle) intro.appendChild(make("p", "ed-sub", c.subtitle));
    if (c.summary) intro.appendChild(make("p", "ed-desc", c.summary));
    if (c.duration) intro.appendChild(make("p", "ed-duration", "Duration: " + c.duration));
    var facts = make("dl", "cs-facts");
    (c.facts || []).forEach(function (f) {
      if (!f.value) return;   // blank facts stay off the page
      facts.appendChild(make("dt", null, f.label));
      facts.appendChild(make("dd", null, f.value));
    });
    intro.appendChild(facts);
    hero.appendChild(intro);
    // one dot per case study, like the page markers in a printed portfolio
    var dots = make("nav", "ed-dots");
    dots.setAttribute("aria-label", "Case studies");
    W.projects.forEach(function (q) {
      if (!q.caseStudy || !caseById[q.caseStudy.id]) return;
      var a = make("a");
      a.href = "#works/" + q.caseStudy.id;
      a.title = q.title; a.setAttribute("aria-label", q.title);
      if (q === p) a.setAttribute("aria-current", "page");
      dots.appendChild(a);
    });
    if (c.projectDots) hero.appendChild(dots);   // projectDots: true in content.js brings the side dots back
    return hero;
  }

  /* =====================================================================
     STUDIO CASE STUDY (layout: "studio" in content.js) - used by HEARTH.
     Cream page, sage accents, numbered sections, click-to-enlarge images.
     ===================================================================== */

  // fade sections in as they scroll into view
  var revealObs = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }) : null;
  function reveal(el) {
    el.classList.add("rv");
    if (revealObs) revealObs.observe(el); else el.classList.add("in");
    return el;
  }
  var stillMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // full-size image viewer: the photo grows out of its spot on the page (thumb) and shrinks back when closed
  var lightbox, lbThumb, lbClosing;
  var LB_EASE = "cubic-bezier(.2,.7,.2,1)";
  // where the enlarged photo has to start so it lines up exactly with the (often cropped) one on the page
  function thumbPose(thumb, big) {
    if (!thumb || !thumb.isConnected || !thumb.naturalWidth) return null;
    var box = thumb.getBoundingClientRect(), frame = thumb.parentNode.getBoundingClientRect(), end = big.getBoundingClientRect();
    if (!box.width || !end.width || frame.bottom < 0 || frame.top > window.innerHeight) return null;
    var css = getComputedStyle(thumb), ratio = thumb.naturalWidth / thumb.naturalHeight;
    var w = box.width, h = box.height;
    if (css.objectFit === "cover") { w = Math.max(box.width, box.height * ratio); h = w / ratio; }
    else if (css.objectFit === "contain") { w = Math.min(box.width, box.height * ratio); h = w / ratio; }
    var pos = css.objectPosition.split(" ").map(function (v) { return /%$/.test(v) ? parseFloat(v) / 100 : 0.5; });
    var x = box.left + (box.width - w) * pos[0], y = box.top + (box.height - h) * pos[1], k = w / end.width;
    function cut(v) { return Math.max(0, v / k) + "px"; }
    return {
      transformOrigin: "0 0",
      transform: "translate(" + (x - end.left) + "px," + (y - end.top) + "px) scale(" + k + ")",
      clipPath: "inset(" + [cut(frame.top - y), cut(x + w - frame.right), cut(y + h - frame.bottom), cut(frame.left - x)].join(" ") + ")"
    };
  }
  var LB_OPEN = { transformOrigin: "0 0", transform: "none", clipPath: "inset(0px 0px 0px 0px)" };
  function closeLightbox() {
    if (lbClosing) return;
    var big = lightbox.querySelector("img"), pose = calm() || !big.animate ? null : thumbPose(lbThumb, big);
    if (!pose) { lightbox.close(); return; }
    lbClosing = true;
    lightbox.classList.add("closing");
    big.animate([LB_OPEN, pose], { duration: 260, easing: LB_EASE, fill: "forwards" });
    setTimeout(function () { lightbox.close(); }, 250);
  }
  function openLightbox(src, alt, thumb) {
    if (!lightbox) {
      lightbox = make("dialog", "st-lightbox");
      lightbox.setAttribute("aria-label", "Enlarged image");
      var x = make("button", "close", "×");
      x.type = "button"; x.setAttribute("aria-label", "Close");
      x.addEventListener("click", closeLightbox);
      lightbox.appendChild(x);
      lightbox.appendChild(make("img"));
      lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
      lightbox.addEventListener("cancel", function (e) { e.preventDefault(); closeLightbox(); });   // Esc
      lightbox.addEventListener("close", function () {
        lbClosing = false;
        lightbox.classList.remove("closing");
        var i = lightbox.querySelector("img");
        if (i.getAnimations) i.getAnimations().forEach(function (a) { a.cancel(); });
      });
      document.body.appendChild(lightbox);
    }
    var big = lightbox.querySelector("img");
    lbThumb = thumb;
    big.alt = alt || "";
    if (thumb && thumb.complete && thumb.naturalWidth) {
      // start with the copy already on the page, then swap in the original once it has arrived
      big.style.setProperty("--w", (PHOTOS[src] ? PHOTOS[src][0] : thumb.naturalWidth) + "px");
      big.style.setProperty("--r", thumb.naturalWidth / thumb.naturalHeight);
      big.classList.add("sized");
      big.src = thumb.currentSrc || thumb.src;
      var full = new Image();
      full.src = src;
      var swap = function () { if (lbThumb === thumb) big.src = src; };
      if (full.decode) full.decode().then(swap, swap); else full.onload = swap;
    } else {
      big.classList.remove("sized");
      big.src = src;
    }
    lightbox.showModal();
    var pose = calm() || !big.animate ? null : thumbPose(thumb, big);
    if (pose) big.animate([pose, LB_OPEN], { duration: 420, easing: LB_EASE });
  }

  // zoom into one spot of a photo: the point at focus (x%, y%) sits in the middle of the frame
  function cropTo(img, frame, fx, fy, zoom) {
    function fit() {
      var fw = frame.clientWidth, fh = frame.clientHeight;
      if (!fw || !fh || !img.naturalWidth) return;
      var s = Math.max(fw / img.naturalWidth, fh / img.naturalHeight) * zoom;
      var w = img.naturalWidth * s, h = img.naturalHeight * s;
      var left = Math.min(0, Math.max(fw - w, fw / 2 - fx * w));
      var top = Math.min(0, Math.max(fh - h, fh / 2 - fy * h));
      img.style.width = w + "px"; img.style.height = h + "px";
      img.style.left = left + "px"; img.style.top = top + "px";
    }
    img.classList.add("cropped");
    img.addEventListener("load", fit);   // also runs when the browser switches to another size
    fit();
    if ("ResizeObserver" in window) new ResizeObserver(fit).observe(frame);
    else window.addEventListener("resize", fit);
  }

  // one image (or a labeled placeholder when src is "")
  // im: { src, alt, caption, fig, focus: "50% 20%", zoom: 2, fit: "contain", bg, file, hint, ratio }
  // vw: how much of the window the photo needs on desktop (60 unless given)
  function stPicture(im, cls, vw) {
    im = im || {};
    var fig = make("figure", "st-img" + (cls ? " " + cls : ""));
    var frame;
    if (!im.src) {
      frame = make("div", "st-frame st-ph-box");
      frame.appendChild(make("span", "st-ph-hint", im.hint || "Add an image"));
      if (im.file) frame.appendChild(make("code", null, im.file));
    } else {
      frame = make("div", "st-frame" + (im.fit === "contain" ? " contain" : ""));
      var img = make("img");
      // big rows and zoomed-in crops need more pixels than the default
      setPhoto(img, im.src, Math.round(/hero|closing|m-full|wide/.test(cls || "") ? 100 * (im.zoom || 1) : (vw || 60) * (im.zoom || 1)) + "vw"); img.alt = im.alt || ""; img.loading = "lazy";
      if (im.bg) frame.style.background = im.bg;
      if (im.ratio) { frame.style.aspectRatio = im.ratio; frame.style.height = "auto"; }   // e.g. "1100 / 274": keep the image's own shape
      var f = (im.focus || "50% 50%").split(" ").map(function (v) { return parseFloat(v) / 100; });
      if (im.zoom) cropTo(img, frame, f[0], f[1], im.zoom);
      else if (im.focus) img.style.objectPosition = im.focus;
      frame.appendChild(img);
      // click (or Enter) to see the whole image, uncropped
      frame.tabIndex = 0;
      frame.setAttribute("role", "button");
      frame.setAttribute("aria-label", "Enlarge image" + (im.alt ? ": " + im.alt : ""));
      frame.addEventListener("click", function () { openLightbox(im.src, im.alt, img); });
      frame.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(im.src, im.alt, img); }
      });
    }
    if (im.ratio) frame.style.aspectRatio = im.ratio;
    fig.appendChild(frame);
    if (im.caption) {
      var cap = make("figcaption");
      if (im.fig) cap.appendChild(make("span", "st-fig", im.fig));
      cap.appendChild(document.createTextNode(im.caption));
      fig.appendChild(cap);
    }
    return fig;
  }

  function two(n) { return (n < 10 ? "0" : "") + n; }
  function stTag(label) { return make("p", "st-tag", label); }
  // section heading: label on the left, title and short intro on the right
  function stHead(s) {
    var head = make("div", "st-head");
    head.appendChild(stTag(s.label));
    var main = make("div", "st-head-main");
    if (s.title) main.appendChild(make("h2", null, s.title));
    (s.text || []).forEach(function (t) { main.appendChild(make("p", null, t)); });
    head.appendChild(main);
    return head;
  }

  /* Page-turning book built from page images.
     Desktop: cover alone, then two-page spreads, then the back cover alone.
     Phone (narrow): one page at a time. Click/tap a side, swipe, or use the arrow keys. */
  function flipbook(s, title) {
    var count = s.pageCount || 0, pad = String(count).length < 2 ? 2 : String(count).length;
    var pages = [];
    for (var n = 1; n <= count; n++) pages.push(s.pages.replace("{n}", ("000" + n).slice(-pad)));
    var pw = s.pageWidth || 2, ph = s.pageHeight || 3;    // page shape (2:3 by default)
    var back = s.backCover !== false;                      // last page = back cover, shown alone

    var wrap = make("div", "fb");
    wrap.setAttribute("role", "region");
    wrap.setAttribute("aria-roledescription", "flipbook");
    wrap.setAttribute("aria-label", s.frameTitle || (title + " book"));
    wrap.tabIndex = 0;
    var stage = make("div", "fb-stage");
    var book = make("div", "fb-book");
    var L = make("div", "fb-slot fb-l"), R = make("div", "fb-slot fb-r");
    book.appendChild(L); book.appendChild(R);
    stage.appendChild(book);
    wrap.appendChild(stage);

    var bar = make("div", "fb-bar");
    var prev = make("button", "fb-btn", "←"), next = make("button", "fb-btn", "→");
    prev.type = next.type = "button";
    prev.setAttribute("aria-label", "Previous page"); next.setAttribute("aria-label", "Next page");
    var count_ = make("p", "fb-count"); count_.setAttribute("aria-live", "polite");
    var full = make("button", "fb-full", s.fullLabel || "Full screen");
    full.type = "button";
    bar.appendChild(prev); bar.appendChild(count_); bar.appendChild(next); bar.appendChild(full);
    wrap.appendChild(bar);

    var narrow = window.matchMedia("(max-width: 760px)");
    var views, at = 0, busy = false;

    function build() {
      views = [];
      if (narrow.matches) { pages.forEach(function (_, i) { views.push([i]); }); return; }
      views.push([null, 0]);
      var last = back ? count - 2 : count - 1;
      for (var i = 1; i <= last; i += 2) views.push([i, i + 1 <= last ? i + 1 : null]);
      if (back && count > 1) views.push([count - 1, null]);
    }
    function firstPage(v) { return v[0] != null ? v[0] : v[1]; }
    function viewOf(page) {
      for (var i = 0; i < views.length; i++) if (views[i].indexOf(page) >= 0) return i;
      return 0;
    }
    function pic(i) {
      if (i == null || !pages[i]) return null;
      var im = make("img");
      setPhoto(im, pages[i], "50vw"); im.alt = "Page " + (i + 1); im.draggable = false;
      return im;
    }
    function fill(slot, i) { slot.textContent = ""; var im = pic(i); if (im) slot.appendChild(im); slot.classList.toggle("blank", !im); }
    function preload(v) { (views[v] || []).forEach(function (i) { if (i != null) { var im = new Image(); setPhoto(im, pages[i], "50vw"); } }); }
    function shape() {
      var single = narrow.matches;
      wrap.classList.toggle("single", single);
      var r = single ? pw / ph : 2 * pw / ph;
      book.style.aspectRatio = (single ? pw : 2 * pw) + " / " + ph;
      book.style.maxWidth = "calc(var(--fb-h, 74vh) * " + r.toFixed(4) + ")";
    }
    function shift() {
      // closed book (only one side showing): slide it so the visible page sits in the middle
      var v = views[at];
      var x = narrow.matches ? 0 : (v[0] == null ? -25 : v[1] == null ? 25 : 0);
      book.style.transform = "translateX(" + x + "%)";
    }
    function label() {
      var v = views[at].filter(function (i) { return i != null; }).map(function (i) { return i + 1; });
      count_.textContent = v.join("–") + " / " + count;
      prev.disabled = at === 0; next.disabled = at === views.length - 1;
    }
    function show() {
      var v = views[at];
      if (narrow.matches) { fill(R, v[0]); L.textContent = ""; }
      else { fill(L, v[0]); fill(R, v[1]); }
      shift(); label(); preload(at + 1); preload(at - 1);
    }

    function leaf(side, front, backPage) {
      var lf = make("div", "fb-leaf fb-leaf-" + side);
      var f = make("div", "fb-face fb-front"), b = make("div", "fb-face fb-back");
      var a = pic(front), c = pic(backPage);
      if (a) f.appendChild(a); else f.className += " blank";
      if (c) b.appendChild(c); else b.className += " blank";
      lf.appendChild(f); lf.appendChild(b);
      book.appendChild(lf);
      return lf;
    }
    function go(dir) {
      var to = at + dir;
      if (busy || to < 0 || to >= views.length) return;
      var A = views[at], B = views[to];
      var still = stillMotion || !book.animate;
      at = to;
      if (still) { show(); return; }
      busy = true;
      var lf, kf;
      if (narrow.matches) {
        // single page: forward lifts the current page away; back brings the previous page in
        if (dir > 0) { lf = leaf("r", A[0], null); lf.classList.add("solo"); fill(R, B[0]); kf = [{ transform: "rotateY(0deg)" }, { transform: "rotateY(-180deg)" }]; }
        else { lf = leaf("r", B[0], null); lf.classList.add("solo"); kf = [{ transform: "rotateY(-180deg)" }, { transform: "rotateY(0deg)" }]; }
      } else if (dir > 0) {
        lf = leaf("r", A[1], B[0]); fill(R, B[1]);
        kf = [{ transform: "rotateY(0deg)" }, { transform: "rotateY(-180deg)" }];
      } else {
        lf = leaf("l", A[0], B[1]); fill(L, B[0]);
        kf = [{ transform: "rotateY(0deg)" }, { transform: "rotateY(180deg)" }];
      }
      shift();
      var anim = lf.animate(kf, { duration: 760, easing: "cubic-bezier(.45,.05,.25,1)", fill: "forwards" });
      anim.onfinish = function () { show(); lf.remove(); busy = false; };
      label();
    }
    var touched = false;                                   // the reader has turned a page themselves
    function user(dir) { touched = true; go(dir); }

    prev.addEventListener("click", function () { user(-1); });
    next.addEventListener("click", function () { user(1); });
    // click/tap a side of the book to turn that way
    book.addEventListener("click", function (e) {
      var r = book.getBoundingClientRect();
      user(e.clientX - r.left < r.width / 2 ? -1 : 1);
    });
    wrap.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { user(1); e.preventDefault(); }
      else if (e.key === "ArrowLeft") { user(-1); e.preventDefault(); }
    });
    var sx = null;
    book.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    book.addEventListener("touchend", function (e) {
      if (sx == null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) user(dx < 0 ? 1 : -1);
    });
    full.addEventListener("click", function () {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (wrap.requestFullscreen) wrap.requestFullscreen();
    });
    document.addEventListener("fullscreenchange", function () {
      full.textContent = document.fullscreenElement === wrap ? (s.exitLabel || "Exit full screen") : (s.fullLabel || "Full screen");
    });
    function remode() {
      var page = firstPage(views[at]);
      build(); at = viewOf(page); shape(); show();
    }
    if (narrow.addEventListener) narrow.addEventListener("change", remode); else narrow.addListener(remode);

    build(); shape(); show();

    // Hint that the book is interactive: the first time it scrolls into view, it turns one page by itself.
    // Skipped with reduced motion, or if the reader has already turned a page. Turn off with autoTurn: false.
    if (s.autoTurn !== false && !stillMotion && "IntersectionObserver" in window) {
      var hintTimer = null, seen = false;
      // the section fades in (0.9s) when it reaches the screen: only turn once that has finished
      function shown() { var sec = wrap.closest(".rv"); return !sec || sec.classList.contains("in"); }
      function hint() {
        if (!seen) { hintTimer = null; return; }
        if (!shown()) { hintTimer = setTimeout(hint, 150); return; }
        hintTimer = setTimeout(function () {
          if (!seen) { hintTimer = null; return; }       // scrolled away in the meantime: wait for the next visit
          io.disconnect();
          if (!touched && at === 0 && !document.hidden) go(1);
        }, 1000);
      }
      var io = new IntersectionObserver(function (entries) {
        seen = entries[0].intersectionRatio >= 0.6;
        if (seen && !hintTimer) hint();
      }, { threshold: [0, 0.6] });
      io.observe(book);
    }
    return wrap;
  }

  function renderStudio(p, c, root) {
    // no hero block: build one from the older fields (subtitle, facts, heroImage)
    var H = c.hero || {
      title: p.title,
      subtitle: c.subtitle,
      description: p.description,
      meta: c.facts,
      image: c.heroImage ? { src: c.heroImage, alt: c.heroImageAlt, fit: c.heroImageFit, bg: c.heroImageBg } : null
    };
    var secs = c.sections || [];

    /* 01 hero */
    var hero = make("section", "st-hero" + (H.layout === "embed" ? " embed" : ""));   // embed: tall photo beside the text, title running over it
    hero.id = "st-01";
    var top = make("div", "st-hero-top");
    top.appendChild(stTag(H.kicker || labelFor[p.category] || ""));
    if (H.year) top.appendChild(make("p", "st-year", H.year));
    hero.appendChild(top);
    if (H.note) {
      // small status badge, e.g. "Case study in progress"
      var note = make("p", "st-note");
      note.appendChild(make("span", "st-note-dot"));
      note.appendChild(document.createTextNode(H.note));
      hero.appendChild(note);
    }
    // titleCover: the project's animated cover logo (js/covers.js) plays in place of the title text
    var tCover = (H.titleCover || c.titleCover) && window.SITE_COVERS && window.SITE_COVERS[H.titleCover || c.titleCover];
    if (tCover) {
      var th1 = make("h1", "st-title st-title-cover");
      // crop the card's tall frame down to the logo itself (overflow stays visible so pieces fly in from outside)
      th1.innerHTML = tCover.replace(/viewBox="[^"]*"/, 'viewBox="' + (H.titleCoverViewBox || c.titleCoverViewBox || "0 0 1080 370") + '"')
                            .replace(/aria-label="[^"]*"/, 'aria-label="' + (H.title || p.title) + '"');
      hero.appendChild(th1);
      animateCover(th1.firstElementChild, th1);
    } else hero.appendChild(make("h1", "st-title", H.title || p.title));
    // subtitleUnderTitle: subtitle sits right under the big title instead of with the description
    if (H.subtitle && H.subtitleUnderTitle) hero.appendChild(make("p", "st-sub st-sub-top", H.subtitle));
    var body = make("div", "st-hero-body"), txt = make("div", "st-hero-text");
    if (H.subtitle && !H.subtitleUnderTitle) txt.appendChild(make("p", "st-sub", H.subtitle));
    if (H.description) txt.appendChild(make("p", "st-desc", H.description));
    body.appendChild(txt);
    var meta = make("dl", "st-meta");
    (H.meta || []).forEach(function (m) {
      if (!m.value) return;
      var row = make("div");
      row.appendChild(make("dt", null, m.label));
      row.appendChild(make("dd", null, m.value));
      meta.appendChild(row);
    });
    body.appendChild(meta);
    hero.appendChild(body);
    if (H.image !== false) hero.appendChild(stPicture(H.image, "st-hero-img"));   // image: false = no hero picture (e.g. a flipbook follows)
    // quick links to each section (smooth scroll)
    var index = make("nav", "st-index");
    index.setAttribute("aria-label", "Sections");
    secs.forEach(function (s, i) {
      var b = make("button");
      b.type = "button";
      b.appendChild(document.createTextNode(s.label));
      b.addEventListener("click", function () {
        $("st-" + two(i + 2)).scrollIntoView({ behavior: stillMotion ? "auto" : "smooth", block: "start" });
      });
      index.appendChild(b);
    });
    hero.appendChild(index);
    root.appendChild(hero);

    /* 02-08 */
    secs.forEach(function (s, i) {
      var num = two(i + 2);
      var sec = make("section", "st-sec st-" + s.type + (s.className ? " " + s.className : ""));   // className: extra hook for per-project styles
      sec.id = "st-" + num;

      // reflection: text over a faded nature photo, then next project / all works
      if (s.type === "reflection") {
        if (s.background) {
          var bg = make("div", "st-refl-bg");
          bg.setAttribute("aria-hidden", "true");
          bg.style.backgroundImage = "url(\"" + photoUrl(s.background) + "\")";
          if (s.backgroundPosition) bg.style.backgroundPosition = s.backgroundPosition;
          if (s.backgroundZoom) bg.style.backgroundSize = (s.backgroundZoom * 100) + "% auto";
          sec.appendChild(bg);
        }
        var inner = make("div", "st-refl-inner");
        inner.appendChild(stHead({ label: s.label, title: s.title }));
        var cols = make("div", "st-refl-body");
        (s.text || []).forEach(function (t) { cols.appendChild(make("p", null, t)); });
        inner.appendChild(cols);
        var rnav = make("nav", "st-next");
        rnav.setAttribute("aria-label", "More projects");
        var rlist = W.projects.filter(function (q) { return q.caseStudy && caseById[q.caseStudy.id]; });
        var rnext = rlist[(rlist.indexOf(p) + 1) % rlist.length];
        if (rnext && rnext !== p) {
          var ra = make("a");
          ra.href = "#works/" + rnext.caseStudy.id;
          ra.appendChild(make("span", null, s.nextLabel || "Next project"));
          ra.appendChild(make("b", null, rnext.title + " →"));
          rnav.appendChild(ra);
        }
        var rb = make("a");
        rb.href = "#works";
        rb.appendChild(make("span", null, s.backLabel || "Portfolio"));
        rb.appendChild(make("b", null, "← All works"));
        rnav.appendChild(rb);
        inner.appendChild(rnav);
        sec.appendChild(inner);
        root.appendChild(reveal(sec));
        return;
      }

      if (s.type === "closing") {
        var grid = make("div", "st-closing-grid");
        grid.appendChild(stPicture(s.image, "st-closing-img"));
        var side = make("div", "st-closing-text");
        side.appendChild(stTag(s.label));
        side.appendChild(make("h2", "st-closing-title", s.title || p.title));
        (s.text || []).forEach(function (t) { side.appendChild(make("p", null, t)); });
        // next project + back to all works
        var nav = make("nav", "st-next");
        nav.setAttribute("aria-label", "More projects");
        var list = W.projects.filter(function (q) { return q.caseStudy && caseById[q.caseStudy.id]; });
        var next = list[(list.indexOf(p) + 1) % list.length];
        if (next && next !== p) {
          var a = make("a");
          a.href = "#works/" + next.caseStudy.id;
          a.appendChild(make("span", null, s.nextLabel || "Next project"));
          a.appendChild(make("b", null, next.title + " →"));
          nav.appendChild(a);
        }
        var back = make("a");
        back.href = "#works";
        back.appendChild(make("span", null, s.backLabel || "Portfolio"));
        back.appendChild(make("b", null, "← All works"));
        nav.appendChild(back);
        side.appendChild(nav);
        grid.appendChild(side);
        sec.appendChild(grid);
        root.appendChild(reveal(sec));
        return;
      }

      sec.appendChild(stHead(s));

      // Section types the studio layout has no design for (carousel, compare slider, hotspots, research, cards...)
      // use the standard builder for their content, under the studio heading, restyled by .st-legacy in style.css.
      var STUDIO_TYPES = ["concept", "moodboard", "process", "details", "nesting", "lists", "split", "table", "gallery", "flipbook"];
      if (STUDIO_TYPES.indexOf(s.type) < 0) {
        var legacy = renderSection(s);
        legacy.removeChild(legacy.firstChild);   // drop its own label/title/text; the studio heading shows them
        legacy.className += " st-legacy";
        sec.className += " st-has-legacy";
        sec.appendChild(legacy);
        root.appendChild(reveal(sec));
        return;
      }

      if (s.type === "concept") {
        if (s.problem) {
          var prob = make("div", "st-problem");
          var art0 = make("div", "st-problem-art");
          var pimg = make("img"); setPhoto(pimg, s.problem.image.src); pimg.alt = s.problem.image.alt || "";
          art0.appendChild(pimg);
          prob.appendChild(art0);
          var ptxt = make("div", "st-problem-text");
          if (s.problem.title) ptxt.appendChild(make("h3", null, s.problem.title));
          (s.problem.text || []).forEach(function (t) { ptxt.appendChild(make("p", null, t)); });
          prob.appendChild(ptxt);
          sec.appendChild(prob);
        }
        var feats = make("div", "st-features");
        (s.features || []).forEach(function (ft, j) {
          var art = make("article", "st-feature");
          art.appendChild(stPicture(ft.image));
          var h3 = make("h3");
          h3.appendChild(document.createTextNode(ft.title));
          art.appendChild(h3);
          art.appendChild(make("p", null, ft.text));
          feats.appendChild(art);
        });
        if (feats.childNodes.length) sec.appendChild(feats);
      }

      if (s.type === "moodboard") {
        var mood = make("div", "st-mood" + (s.collage ? " st-collage" : ""));
        (s.items || []).forEach(function (it, j) {
          it.fig = it.fig || "Fig. " + (j + 1);
          var pic = stPicture(it, "m-" + (it.size || "md"), it.size === "lg" ? 80 : 60);
          if (s.collage && it.at) {
            // at: [first column, last column + 1, first row, last row + 1] on a 12-column grid
            pic.style.gridColumn = it.at[0] + " / " + it.at[1];
            pic.style.gridRow = it.at[2] + " / " + it.at[3];
            pic.style.setProperty("--tilt", (it.tilt || 0) + "deg");
            if (it.z) pic.style.zIndex = it.z;
          }
          mood.appendChild(pic);
        });
        if (s.aside) {
          var aside = make("div", "st-mood-aside");
          [].concat(s.aside).forEach(function (t) { aside.appendChild(make("p", "", t)); });
          mood.appendChild(aside);
        }
        sec.appendChild(mood);
        if (s.typeSpecimen) {
          // live type specimen: one row per style, set in the real font
          var T = s.typeSpecimen, tw2 = make("div", "st-type");
          tw2.appendChild(make("p", "st-mini", T.title || "Typography"));
          (T.samples || []).forEach(function (sm) {
            var row = make("div", "st-type-row");
            row.appendChild(make("p", "st-type-label", (T.font || "") + (sm.label ? " " + sm.label : "")));
            var tx = make("p", "st-type-sample", sm.text || T.text || "The quick brown fox jumps over the lazy dog");
            tx.style.fontFamily = "\"" + T.font + "\", sans-serif";
            if (sm.weight) tx.style.fontWeight = sm.weight;
            if (sm.settings) tx.style.fontVariationSettings = sm.settings;
            row.appendChild(tx);
            tw2.appendChild(row);
          });
          sec.appendChild(tw2);
        }
        if (s.palette) {
          var pal = make("div", "st-palette-wrap");
          pal.appendChild(make("p", "st-mini", s.paletteTitle || "Color exploration"));
          var ul = make("ul", "st-palette");
          s.palette.forEach(function (col) {
            var li = make("li"), sw = make("span", "sw");
            sw.style.background = col.color;
            li.appendChild(sw);
            li.appendChild(make("b", null, col.name));
            li.appendChild(make("span", null, col.color + (col.note ? " · " + col.note : "")));
            ul.appendChild(li);
          });
          pal.appendChild(ul);
          sec.appendChild(pal);
        }
      }

      if (s.type === "process") {
        var ol = make("ol", "st-steps");
        ol.style.setProperty("--n", (s.steps || []).length);
        (s.steps || []).forEach(function (st, j) {
          var li = make("li");
          li.appendChild(make("span", "st-step-num", two(j + 1)));
          if (st.images) {
            // several images stacked in the space of one (e.g. two CAD views)
            var stack = make("div", "st-stack");
            stack.style.setProperty("--rows", st.images.length);
            st.images.forEach(function (im) { stack.appendChild(stPicture(im, "", 40)); });
            li.appendChild(stack);
          } else li.appendChild(stPicture(st.image, "", 50));
          li.appendChild(make("h3", null, st.title));
          if (st.text) li.appendChild(make("p", null, st.text));
          ol.appendChild(li);
        });
        sec.appendChild(ol);
      }

      if (s.type === "details") {
        var wrap = make("div", "st-anatomy"), legend = make("ol", "st-legend");
        var stage = make("div", "st-stage"), shot = make("img");
        setPhoto(shot, s.image.src); shot.alt = s.image.alt || ""; shot.loading = "lazy";
        if (s.image.bg) stage.style.background = s.image.bg;
        stage.appendChild(shot);
        var dots = [], items = [];
        function pick(k) {
          dots.forEach(function (d, m) { d.classList.toggle("on", m === k); });
          items.forEach(function (b, m) { b.classList.toggle("on", m === k); });
        }
        (s.callouts || []).forEach(function (co, j) {
          var d = make("button", "st-dot", String(j + 1));
          d.type = "button";
          d.style.left = co.x + "%"; d.style.top = co.y + "%";
          d.setAttribute("aria-label", co.title);
          d.addEventListener("mouseenter", function () { pick(j); });
          d.addEventListener("focus", function () { pick(j); });
          d.addEventListener("click", function () { pick(j); });
          stage.appendChild(d); dots.push(d);
          var li = make("li"), b = make("button", "st-leg");
          b.type = "button";
          b.appendChild(make("span", "n", two(j + 1)));
          b.appendChild(make("b", null, co.title));
          b.appendChild(make("span", "t", co.text));
          b.addEventListener("mouseenter", function () { pick(j); });
          b.addEventListener("focus", function () { pick(j); });
          b.addEventListener("click", function () { pick(j); });
          li.appendChild(b); legend.appendChild(li); items.push(b);
        });
        wrap.appendChild(legend);
        wrap.appendChild(stage);
        sec.appendChild(wrap);
        if (s.exploded) {
          var ex = make("div", "st-exploded");
          ex.appendChild(stPicture(s.exploded.image));
          var et = make("div", "st-exploded-text");
          et.appendChild(make("p", "st-mini", s.exploded.label || "Exploded view"));
          et.appendChild(make("h3", null, s.exploded.title));
          if (s.exploded.text) et.appendChild(make("p", null, s.exploded.text));
          ex.appendChild(et);
          sec.appendChild(ex);
        }
      }

      if (s.type === "nesting") {
        var cfg = make("ol", "st-configs");
        (s.configs || []).forEach(function (cf, j) {
          var li = make("li");
          li.appendChild(stPicture(cf.image));
          var lab = make("p", "st-cfg-label");
          lab.appendChild(make("span", null, String.fromCharCode(65 + j)));
          lab.appendChild(document.createTextNode(cf.title));
          li.appendChild(lab);
          li.appendChild(make("p", "st-cfg-text", cf.text));
          cfg.appendChild(li);
        });
        sec.appendChild(cfg);
        if (s.statement) sec.appendChild(make("p", "st-statement", s.statement));
      }

      // columns of bold-lead lists, plus an optional highlighted callout box
      if (s.type === "lists") {
        var lw = make("div", "st-lists-grid");
        (s.columns || []).forEach(function (col) {
          var cd = make("div", "st-list-col");
          if (col.title) cd.appendChild(make("h3", null, col.title));
          var ul = make("ul");
          (col.items || []).forEach(function (it) {
            var li = make("li");
            if (it.b) li.appendChild(make("b", null, it.b));
            li.appendChild(document.createTextNode(it.t || it));
            ul.appendChild(li);
          });
          cd.appendChild(ul);
          lw.appendChild(cd);
        });
        if (s.callout) {
          var co = make("aside", "st-callout");
          co.appendChild(make("h3", null, s.callout.title));
          co.appendChild(make("p", null, s.callout.text));
          lw.appendChild(co);
        }
        sec.appendChild(lw);
      }

      // image(s) on one side, a list on the other
      if (s.type === "split") {
        if (s.lead) sec.appendChild(stPicture(s.lead, "st-split-lead"));   // optional wide image above the image + list row
        if (s.methods) {
          // methods: { title, items: [{ b, t }] }, a row of short labelled notes under the lead image
          var mw = make("div", "st-methods");
          if (s.methods.title) mw.appendChild(make("p", "st-mini", s.methods.title));
          var mg = make("div", "st-methods-grid");
          (s.methods.items || []).forEach(function (it) {
            var mc = make("div", "st-method");
            mc.appendChild(make("h3", null, it.b));
            mc.appendChild(make("p", null, it.t));
            mg.appendChild(mc);
          });
          mw.appendChild(mg);
          sec.appendChild(mw);
        }
        var sp = make("div", "st-split-grid" + (s.reverse ? " rev" : "") + (s.note ? " has-note" : ""));
        var sm = make("div", "st-split-media n" + (s.images || []).length + (s.stack ? " stack" : ""));   // stack: images one above the other
        (s.images || []).forEach(function (im) { sm.appendChild(stPicture(im, /mc-wide/.test(s.className || "") ? "wide" : "")); });
        sp.appendChild(sm);
        var sl = make("div", "st-split-list");
        if (s.listTitle) sl.appendChild(make("p", "st-mini", s.listTitle));
        var ol2 = make("ol");
        (s.list || []).forEach(function (it, j) {
          var li = make("li");
          if (it && typeof it === "object") {
            // { b: "Bold lead", t: "Explanation" }
            var itx = make("span");
            itx.appendChild(make("b", null, it.b));
            itx.appendChild(document.createTextNode(it.t));
            li.appendChild(itx);
          } else li.appendChild(make("span", null, it));
          ol2.appendChild(li);
        });
        sl.appendChild(ol2);
        if (s.note) {
          // short text block under the list (e.g. "Exploring color language")
          var nt = make("div", "st-split-note");
          if (s.note.label) nt.appendChild(make("p", "st-mini", s.note.label));
          if (s.note.title) nt.appendChild(make("h3", null, s.note.title));
          (s.note.text || []).forEach(function (t) { nt.appendChild(make("p", null, t)); });
          sl.appendChild(nt);
        }
        sp.appendChild(sl);
        sec.appendChild(sp);
      }

      // simple data table (e.g. bill of materials)
      if (s.type === "table") {
        var tw = make("div", "st-tablebox"), tb = make("table", "st-table");
        if (s.caption) tb.appendChild(make("caption", null, s.caption));
        var thead = make("thead"), hr = make("tr");
        (s.columns || []).forEach(function (h) { hr.appendChild(make("th", null, h)); });
        thead.appendChild(hr); tb.appendChild(thead);
        var tbody = make("tbody");
        (s.rows || []).forEach(function (row) {
          var tr = make("tr");
          row.forEach(function (cell) { tr.appendChild(make("td", null, cell)); });
          tbody.appendChild(tr);
        });
        tb.appendChild(tbody);
        if (s.total) {
          var tf = make("tfoot"), fr = make("tr");
          s.total.forEach(function (cell) { fr.appendChild(make("td", null, cell)); });
          tf.appendChild(fr); tb.appendChild(tf);
        }
        tw.appendChild(tb);
        sec.appendChild(tw);
        if (s.key) {
          // optional key under the table: a small heading, then columns of { b, t } notes
          var kw = make("div", "st-table-key");
          if (s.keyTitle) kw.appendChild(make("p", "st-mini", s.keyTitle));
          if (s.keyText) kw.appendChild(make("p", "st-table-key-text", s.keyText));
          var kg = make("div", "st-lists-grid");
          s.key.forEach(function (col) {
            var cd = make("div", "st-list-col");
            if (col.title) cd.appendChild(make("h3", null, col.title));
            var ul = make("ul");
            (col.items || []).forEach(function (it) {
              var li = make("li");
              if (it.b) li.appendChild(make("b", null, it.b));
              li.appendChild(document.createTextNode(it.t || it));
              ul.appendChild(li);
            });
            cd.appendChild(ul);
            kg.appendChild(cd);
          });
          kw.appendChild(kg);
          sec.appendChild(kw);
        }
      }

      if (s.type === "gallery") {
        var gal = make("div", "st-gal"), wide = 0;
        (s.rows || []).forEach(function (row) {
          if (!Array.isArray(row)) {          // { title, images } = a titled sub-group
            var grp = make("div", "st-gal-group");
            if (row.title) grp.appendChild(make("h3", "st-gal-title", row.title));
            gal.appendChild(grp);
            row = row.images || [];
          }
          var r = make("div", "st-row n" + Math.min(row.length, 4));
          if (row.length === 2 && wide++ % 2) r.className += " alt";   // two-image rows alternate their wide side
          row.forEach(function (im) { r.appendChild(stPicture(im, row.length === 1 ? "wide" : "", row.length > 2 ? 120 / row.length : 60)); });
          gal.appendChild(r);
        });
        sec.appendChild(gal);
      }

      // flipbook from page images (pages: "images/x/page-{n}.jpg" + pageCount): our own page-turning book
      if (s.type === "flipbook" && s.pages) {
        sec.appendChild(flipbook(s, p.title));
      }
      // flipbook hosted elsewhere (e.g. Heyzine): embedded page, plus a link to open it full screen
      else if (s.type === "flipbook" && s.src) {
        var fb = make("div", "st-flip");
        var fr = make("iframe");
        fr.src = s.src;
        fr.title = s.frameTitle || (p.title + " flipbook");
        fr.loading = "lazy";
        fr.allowFullscreen = true;
        fr.setAttribute("allow", "fullscreen");
        fb.appendChild(fr);
        sec.appendChild(fb);
        var open = make("a", "st-flip-open", s.openLabel || "Open the book full screen ↗");
        open.href = s.src; open.target = "_blank"; open.rel = "noopener";
        sec.appendChild(open);
      }

      root.appendChild(reveal(sec));
    });
  }

  function renderCase(p) {
    var c = p.caseStudy, root = $("page-case");
    root.textContent = "";
    // per-project label color (e.g. orange for Candle Holder); falls back to the site blue
    if (c.accent) root.style.setProperty("--cs-label", c.accent); else root.style.removeProperty("--cs-label");
    var back = make("a", "back", W.backLabel || "← All works");
    back.href = "#works";
    root.appendChild(back);
    root.classList.toggle("editorial", c.layout === "editorial");
    root.classList.toggle("studio", c.layout === "studio");
    root.dataset.theme = c.theme || "";   // per-project look, e.g. theme: "nomia" in content.js
    if (c.layout === "studio") { renderStudio(p, c, root); return; }
    if (c.layout === "editorial") {
      root.appendChild(editorialHero(p, c));
      var num = 0;
      (c.sections || []).forEach(function (s) {
        var sec = renderSection(s);
        if (s.type !== "banner") {
          // running header like a slide: section name left, page number right
          num++;
          var head = make("div", "cs-head");
          head.appendChild(make("span", null, s.label || ""));
          sec.insertBefore(head, sec.firstChild);
        }
        root.appendChild(sec);
      });
      return;
    }

    var hero = make("div", "cs-hero"), intro = make("div");
    intro.appendChild(make("p", "kind", labelFor[p.category] || p.category));
    var h1 = make("h1", null, c.titleImage ? null : p.title);
    if (c.titleImage) {
      var logo = make("img", "cs-logo");
      logo.src = c.titleImage; logo.alt = p.title;
      h1.appendChild(logo);
    }
    intro.appendChild(h1);
    if (c.subtitle) intro.appendChild(make("p", "lede", c.subtitle));
    var facts = make("dl", "cs-facts");
    (c.facts || []).forEach(function (f) {
      if (!f.value) return;   // blank facts stay off the page
      facts.appendChild(make("dt", null, f.label));
      facts.appendChild(make("dd", null, f.value));
    });
    intro.appendChild(facts);
    hero.appendChild(intro);
    if (c.heroBackground) {
      // photo behind the header, darkened so the title stays readable
      hero.className += " has-bg";
      hero.style.backgroundImage = "linear-gradient(rgba(24,14,8,.62),rgba(24,14,8,.62)), url(\"" + photoUrl(c.heroBackground) + "\")";
    }
    var heroPic = picture(c.heroImage, c.heroImageAlt, "Add a cover image");
    if (c.heroImage && c.heroTint) heroPic.className += " tinted";
    if (c.heroImageShape) heroPic.className += " " + c.heroImageShape;   // e.g. "tall" for portrait photos
    hero.appendChild(heroPic);
    root.appendChild(hero);

    // A section with beside: true joins the one above it as a second column.
    var prev;
    (c.sections || []).forEach(function (s) {
      var sec = renderSection(s);
      if (s.beside && prev) {
        prev.classList.add("pair");
        while (sec.firstChild) prev.appendChild(sec.firstChild);
      } else {
        root.appendChild(sec);
        prev = sec;
      }
    });
  }

  /* ----- back-to-top arrow: appears once you scroll down ----- */
  var toTop = $("toTop");
  toTop.hidden = false;
  function toggleTop() { toTop.classList.toggle("show", window.scrollY > 600); }
  window.addEventListener("scroll", toggleTop, { passive: true });
  toggleTop();
  toTop.addEventListener("click", function () {
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  });

  /* ----- contact panel ----- */
  var C = S.contact, dlg = $("contact");
  $("contactTitle").textContent = C.title;
  $("contactMessage").textContent = C.message;
  C.links.forEach(function (l) {
    var li = make("li"), a = make("a");
    a.href = l.url;
    if (l.url.indexOf("mailto:") !== 0) { a.target = "_blank"; a.rel = "noopener"; }
    a.appendChild(make("b", null, l.label));
    a.appendChild(make("span", null, l.text));
    a.firstChild.style.fontWeight = "500";
    li.appendChild(a);
    $("contactLinks").appendChild(li);
  });
  $("openContact").addEventListener("click", function () { dlg.showModal(); });
  $("closeContact").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

  /* ----- page switching (uses the URL #home / #works / #works/<id> so Back works) ----- */
  var baseTitle = document.title;
  function show(slide) {
    var parts = location.hash.replace("#", "").split("/");
    var page = parts[0] === "works" ? "works" : "home";
    var project = page === "works" && caseById[parts[1]];
    $("page-home").hidden = page !== "home";
    $("page-works").hidden = page !== "works" || !!project;
    $("page-case").hidden = !project;
    // warm cream page color for "studio" case studies (HEARTH)
    document.body.classList.toggle("studio-page", !!(project && project.caseStudy.layout === "studio"));
    if (project) renderCase(project);
    document.title = project ? project.title + " — " + S.name : baseTitle;
    navButtons.forEach(function (b) {
      if (b.dataset.page === page) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    moveNavLine(slide);
    window.scrollTo(0, 0);
  }
  function goTo() {
    show(!calm());
    // move keyboard and screen reader focus to the new page's title
    var title = document.querySelector("main > :not([hidden]) h1") || $("main");
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  }

  /* Page change: a project's photo grows from its card into the case study while the
     rest of the page fades. Other page changes only fade. Browsers without view transitions, and reduced motion, just switch. */
  var morphing = [];
  function clearMorph() {
    morphing.forEach(function (el) { el.style.viewTransitionName = ""; });
    morphing = [];
  }
  function tagMorph(img) {
    // only photos that have loaded and are on screen, so nothing flies in from off the page
    if (!img || !img.complete || !img.naturalWidth) return false;
    var el = img.closest(".feat-frame, .st-frame, .thumb") || img, r = el.getBoundingClientRect();
    if (!r.height || r.bottom < 80 || r.top > window.innerHeight * 0.92) return false;
    el.style.viewTransitionName = "project-photo";
    morphing.push(el);
    return true;
  }
  function cardPhoto(id) {
    var link = id && document.querySelector('main > :not([hidden]) :is(.feat, .work .more)[href="#works/' + id + '"]');
    return link && (link.closest(".feat, .work")).querySelector(".feat-frame img, .thumb > img");
  }
  function heroPhoto() { return $("page-case").querySelector(".st-hero-img img, .ed-photo, .cs-hero .cs-img img"); }
  function pageId() { var id = location.hash.split("/")[1]; return caseById[id] ? id : ""; }

  // load a case study's top photo as soon as someone points at its card
  function warm(p) {
    var c = p.caseStudy, src = c.hero ? c.hero.image && c.hero.image.src : c.heroImage;
    if (!src || p.warmed) return;
    p.warmed = new Image();
    if (c.layout === "editorial") p.warmed.src = photoUrl(src);
    else setPhoto(p.warmed, src, c.layout === "studio" ? "100vw" : "");
  }
  document.querySelectorAll(".feat, .work").forEach(function (card) {
    var link = card.matches("a") ? card : card.querySelector("a.more");
    var p = link && caseById[(link.getAttribute("href") || "").split("/")[1]];
    if (!p) return;
    ["pointerenter", "touchstart", "focusin"].forEach(function (ev) {
      card.addEventListener(ev, function () { warm(p); }, { passive: true });
    });
  });

  var lastId = pageId();
  window.addEventListener("hashchange", function () {
    var from = lastId, to = pageId();
    lastId = to;
    if (!document.startViewTransition || calm() || document.hidden) { clearMorph(); goTo(); return; }
    clearMorph();
    var tagged = !from && tagMorph(cardPhoto(to));
    document.documentElement.classList.toggle("morph-multiply", !!to && caseById[to].caseStudy.layout === "editorial");
    var vt = document.startViewTransition(function () {
      clearMorph();
      goTo();
      if (!tagged) return;
      var img = heroPhoto();
      if (!img) return;
      img.loading = "eager";
      // give the photo a moment to load; if it is slow, the page simply fades instead
      return new Promise(function (done) {
        if (img.complete && img.naturalWidth) { done(); return; }
        img.addEventListener("load", done);
        setTimeout(done, 350);
      }).then(function () { if (lastId === to) tagMorph(img); });
    });
    function ignore() {}
    vt.ready.catch(ignore);   // rejected when a quick second click skips the animation
    vt.finished.catch(ignore).then(function () { if (lastId === to) clearMorph(); });
  });
  // the URL hash picks the page, so the skip link moves focus itself instead of changing the hash
  $("skipLink").addEventListener("click", function (e) {
    e.preventDefault();
    $("main").focus({ preventScroll: true });
    $("main").scrollIntoView();
  });
  show(false);
})();
