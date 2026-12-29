// Mobile navigation toggle — shared across all pages
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      var expanded = nav.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded);
    });
  }
});

// Gallery lightbox — click any gallery photo to see it enlarged, with download option
document.addEventListener('DOMContentLoaded', function () {
  var galleryImgs = document.querySelectorAll('.gallery-grid img, .carousel img');
  if (galleryImgs.length === 0) return;

  var overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.innerHTML =
    '<button class="lightbox-close" aria-label="Close">&times;</button>' +
    '<a class="lightbox-download" download>Download</a>' +
    '<img src="" alt="">' +
    '<div class="lightbox-caption"></div>';
  document.body.appendChild(overlay);

  var overlayImg = overlay.querySelector('img');
  var overlayCaption = overlay.querySelector('.lightbox-caption');
  var closeBtn = overlay.querySelector('.lightbox-close');
  var downloadLink = overlay.querySelector('.lightbox-download');

  galleryImgs.forEach(function (img) {
    img.addEventListener('click', function () {
      overlayImg.src = img.src;
      overlayImg.alt = img.alt;
      var figcaption = img.closest('figure').querySelector('figcaption');
      overlayCaption.textContent = figcaption ? figcaption.textContent : '';

      downloadLink.href = img.src;
      var filename = img.src.split('/').pop();
      downloadLink.setAttribute('download', filename);

      overlay.classList.add('active');
    });
  });

  function closeLightbox() { overlay.classList.remove('active'); }
  closeBtn.addEventListener('click', closeLightbox);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });
});

// Header gets a drop shadow once the page has scrolled a little
document.addEventListener('DOMContentLoaded', function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
});

// Back-to-top button — appears after scrolling down a page
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = '&uarr;';
  document.body.appendChild(btn);

  function onScroll() {
    btn.classList.toggle('visible', window.scrollY > 500);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// Scroll-reveal — fades cards/timeline items/etc. in as they enter view.
// The .reveal class is only ever added here, so if JS doesn't run,
// everything just displays normally with no animation.
document.addEventListener('DOMContentLoaded', function () {
  if (!('IntersectionObserver' in window)) return;

  var targets = document.querySelectorAll(
    '.card, .timeline-item, .passport, .quick-link, .testimonial, .faq-item'
  );
  if (targets.length === 0) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(function (el, i) {
    el.classList.add('reveal');
    // small stagger within each row/group for a nicer cascade
    el.style.transitionDelay = (Math.min(i % 6, 5) * 60) + 'ms';
    io.observe(el);
  });
});

// Animate skill bars from 0 to their target width when scrolled into view
document.addEventListener('DOMContentLoaded', function () {
  var bars = document.querySelectorAll('.skill-bar-fill');
  if (bars.length === 0) return;

  bars.forEach(function (bar) {
    bar.dataset.target = bar.style.width || getComputedStyle(bar).width;
    bar.style.width = '0';
  });

  if (!('IntersectionObserver' in window)) {
    bars.forEach(function (bar) { bar.style.width = bar.dataset.target; });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.target;
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  bars.forEach(function (bar) { io.observe(bar); });
});

// Polish pass: mobile menu closes on link tap / Escape / outside tap
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (!toggle || !nav) return;
  function closeNav() {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeNav);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('open') &&
        !nav.contains(e.target) && !toggle.contains(e.target)) closeNav();
  });
});

// Polish pass: fade images in as they load
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('img').forEach(function (img) {
    if (img.complete && img.naturalWidth > 0) return;
    img.classList.add('fade-in');
    img.addEventListener('load', function () { img.classList.add('loaded'); });
    img.addEventListener('error', function () { img.classList.add('loaded'); });
  });
});

// Polish pass: lightbox prev/next (buttons, arrow keys, swipe)
document.addEventListener('DOMContentLoaded', function () {
  var overlay = document.querySelector('.lightbox-overlay');
  var galleryImgs = Array.prototype.slice.call(
    document.querySelectorAll('.gallery-grid img, .carousel img'));
  if (!overlay || galleryImgs.length === 0) return;
  var overlayImg = overlay.querySelector('img');
  var caption = overlay.querySelector('.lightbox-caption');
  var download = overlay.querySelector('.lightbox-download');

  var prev = document.createElement('button');
  prev.className = 'lightbox-prev'; prev.type = 'button';
  prev.setAttribute('aria-label', 'Previous photo'); prev.innerHTML = '&lsaquo;';
  var next = document.createElement('button');
  next.className = 'lightbox-next'; next.type = 'button';
  next.setAttribute('aria-label', 'Next photo'); next.innerHTML = '&rsaquo;';
  overlay.appendChild(prev); overlay.appendChild(next);

  function currentIndex() {
    for (var i = 0; i < galleryImgs.length; i++) {
      if (galleryImgs[i].src === overlayImg.src) return i;
    }
    return 0;
  }
  function show(i) {
    i = (i + galleryImgs.length) % galleryImgs.length;
    var img = galleryImgs[i];
    overlayImg.src = img.src;
    overlayImg.alt = img.alt;
    var fig = img.closest('figure');
    var cap = fig ? fig.querySelector('figcaption') : null;
    caption.textContent = cap ? cap.textContent : '';
    download.href = img.src;
    download.setAttribute('download', img.src.split('/').pop());
  }
  prev.addEventListener('click', function (e) { e.stopPropagation(); show(currentIndex() - 1); });
  next.addEventListener('click', function (e) { e.stopPropagation(); show(currentIndex() + 1); });
  document.addEventListener('keydown', function (e) {
    if (!overlay.classList.contains('active')) return;
    if (e.key === 'ArrowLeft') show(currentIndex() - 1);
    if (e.key === 'ArrowRight') show(currentIndex() + 1);
  });
  var touchX = null;
  overlay.addEventListener('touchstart', function (e) {
    touchX = e.changedTouches[0].clientX;
  }, { passive: true });
  overlay.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) show(currentIndex() + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });
});

// Photo carousels — turn each gallery grid into a swipeable carousel:
// one photo at a time, swipe/drag/arrows/dots/keyboard, gentle autoplay.
document.addEventListener('DOMContentLoaded', function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.gallery-grid').forEach(function (grid) {
    var figures = Array.prototype.slice.call(grid.querySelectorAll('figure'));
    if (figures.length === 0) return;

    var heading = grid.previousElementSibling;
    var label = heading ? heading.textContent.trim() : 'Photos';

    var carousel = document.createElement('div');
    carousel.className = 'carousel';
    carousel.setAttribute('role', 'region');
    carousel.setAttribute('aria-roledescription', 'carousel');
    carousel.setAttribute('aria-label', label + ' photos');
    carousel.tabIndex = 0;

    var viewport = document.createElement('div');
    viewport.className = 'carousel-viewport';
    var track = document.createElement('div');
    track.className = 'carousel-track';
    figures.forEach(function (fig) {
      fig.classList.add('carousel-slide');
      track.appendChild(fig);
    });
    viewport.appendChild(track);
    carousel.appendChild(viewport);

    var progress = document.createElement('div');
    progress.className = 'carousel-progress';
    carousel.appendChild(progress);

    var counter = document.createElement('div');
    counter.className = 'carousel-counter';
    carousel.appendChild(counter);

    var dotsWrap = document.createElement('div');
    dotsWrap.className = 'carousel-dots';
    var dots = figures.map(function (_, i) {
      var d = document.createElement('button');
      d.type = 'button'; d.className = 'carousel-dot';
      d.setAttribute('aria-label', 'Go to photo ' + (i + 1) + ' of ' + figures.length);
      d.addEventListener('click', function () { go(i, true); });
      dotsWrap.appendChild(d);
      return d;
    });
    if (figures.length > 1) carousel.appendChild(dotsWrap);

    function makeBtn(cls, labelText, html, dir) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'carousel-btn ' + cls;
      b.setAttribute('aria-label', labelText);
      b.innerHTML = html;
      b.addEventListener('click', function () { go(index + dir, true); });
      carousel.appendChild(b);
      return b;
    }
    if (figures.length > 1) {
      makeBtn('carousel-prev', 'Previous photo', '&lsaquo;', -1);
      makeBtn('carousel-next', 'Next photo', '&rsaquo;', 1);
    }

    grid.replaceWith(carousel);

    var index = 0;
    var timer = null;
    var inView = false;
    var paused = false;

    function render() {
      track.style.transform = 'translateX(' + (-index * 100) + '%)';
      figures.forEach(function (fig, i) {
        fig.classList.toggle('active', i === index);
        fig.setAttribute('aria-hidden', i === index ? 'false' : 'true');
      });
      dots.forEach(function (d, i) { d.classList.toggle('active', i === index); });
      counter.textContent = (index + 1) + ' / ' + figures.length;
    }
    function restartProgress() {
      progress.style.animation = 'none';
      void progress.offsetWidth;
      progress.style.animation = '';
    }
    function schedule() {
      clearTimeout(timer);
      carousel.classList.remove('playing');
      if (reduced || figures.length < 2 || !inView || paused) return;
      carousel.classList.add('playing');
      restartProgress();
      timer = setTimeout(function () { go(index + 1, false); }, 5500);
    }
    function go(i, manual) {
      index = (i + figures.length) % figures.length;
      render();
      schedule();
    }
    render();

    // Autoplay only while the carousel is on screen
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        schedule();
      }, { threshold: 0.35 }).observe(carousel);
    } else { inView = true; schedule(); }

    ['mouseenter', 'focusin', 'touchstart'].forEach(function (ev) {
      carousel.addEventListener(ev, function () { paused = true; schedule(); }, { passive: true });
    });
    ['mouseleave', 'focusout'].forEach(function (ev) {
      carousel.addEventListener(ev, function () { paused = false; schedule(); });
    });

    carousel.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1, true); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1, true); }
    });

    // Swipe / drag with the track following the finger
    var startX = null, deltaX = 0, dragging = false;
    viewport.addEventListener('pointerdown', function (e) {
      startX = e.clientX; deltaX = 0; dragging = true;
      track.classList.add('dragging');
      paused = true; schedule();
    });
    viewport.addEventListener('pointermove', function (e) {
      if (!dragging || startX === null) return;
      deltaX = e.clientX - startX;
      var pct = -index * 100 + (deltaX / viewport.clientWidth) * 100;
      track.style.transform = 'translateX(' + pct + '%)';
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      track.classList.remove('dragging');
      if (Math.abs(deltaX) > 48) go(index + (deltaX < 0 ? 1 : -1), true);
      else render();
      startX = null; deltaX = 0;
      paused = false; schedule();
    }
    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);
    viewport.addEventListener('pointerleave', endDrag);
    // A real swipe should not also trigger the lightbox click
    viewport.addEventListener('click', function (e) {
      if (Math.abs(deltaX) > 8) { e.preventDefault(); e.stopPropagation(); }
    }, true);
  });
});

// Dark mode toggle — choice saved in localStorage; first visit follows
// the visitor's system preference (set before paint by the head script).
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.querySelector('.theme-toggle');
  if (!btn) return;
  function sync() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    btn.innerHTML = dark ? '&#9728;' : '&#9790;';
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.title = dark ? 'Light mode' : 'Dark mode';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#101820' : '#1B2A3A');
  }
  sync();
  btn.addEventListener('click', function () {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    var next = dark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    sync();
  });
});

// Share buttons — WhatsApp, Facebook, X, copy link, native share
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.share-bar').forEach(function (bar) {
    var title = bar.getAttribute('data-share-title') || document.title;
    var url = bar.getAttribute('data-share-url') || window.location.href;
    var text = title + ' ' + url;
    function addLink(label, href) {
      var a = document.createElement('a');
      a.className = 'share-btn'; a.textContent = label;
      a.href = href; a.target = '_blank'; a.rel = 'noopener';
      bar.appendChild(a);
    }
    addLink('WhatsApp', 'https://wa.me/?text=' + encodeURIComponent(text));
    addLink('Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url));
    addLink('X', 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(title) + '&url=' + encodeURIComponent(url));
    var copy = document.createElement('button');
    copy.type = 'button'; copy.className = 'share-btn'; copy.textContent = 'Copy link';
    copy.addEventListener('click', function () {
      function done() {
        copy.textContent = 'Copied!';
        setTimeout(function () { copy.textContent = 'Copy link'; }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = url; document.body.appendChild(ta);
        ta.select(); try { document.execCommand('copy'); } catch (e) {}
        ta.remove(); done();
      }
    });
    bar.appendChild(copy);
    if (navigator.share) {
      var nativeBtn = document.createElement('button');
      nativeBtn.type = 'button'; nativeBtn.className = 'share-btn';
      nativeBtn.textContent = 'Share…';
      nativeBtn.addEventListener('click', function () {
        navigator.share({ title: title, text: title, url: url }).catch(function () {});
      });
      bar.appendChild(nativeBtn);
    }
  });
});

// AJAX form submit — stay on the page with an inline thank-you
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('form.ajax-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var original = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      }).then(function (res) {
        if (!res.ok) throw new Error('submit failed');
        var isComment = !!form.closest('.comment-box');
        var msg = form.getAttribute('data-success') ||
          (isComment
            ? 'Thank you! Your comment has been sent to the author.'
            : 'Thank you! Your message has been sent. I will be in touch soon.');
        form.innerHTML = '<p class="form-note">' + msg + '</p>';
      }).catch(function () {
        if (btn) { btn.disabled = false; btn.textContent = original; }
        var note = form.querySelector('.form-error');
        if (!note) {
          note = document.createElement('p');
          note.className = 'form-note form-error';
          form.appendChild(note);
        }
        note.textContent = 'Sorry, that did not go through. Please try again, or email kamalkshetri45@gmail.com directly.';
      });
    });
  });
});
