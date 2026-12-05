(function () {
  'use strict';

  var S = window.SITE || {};
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ICONS = {
    cake: '<path d="M4 20h16M5 20v-7h14v7M5 13c2 0 2-2 3.5-2S10 13 12 13s2-2 3.5-2S17 13 19 13M12 11V8M12 4.5c.9 1 .9 2 0 3-.9-1-.9-2 0-3z"/>',
    cupcake: '<path d="M6.5 12h11l-1.4 8H7.900zM6.500 12C5 9 7 6.500 9.500 6.500 10 4 14 4 14.500 6.500 17 6.500 19 9 17.500 12"/>',
    loaf: '<circle cx="12" cy="13" r="7"/><path d="M12 6v14M7 8.500c2 1.500 8 1.500 10 0M5.500 13h13"/>',
    cap: '<path d="M12 4l9 4-9 4-9-4zM7 10.500V15c0 1.500 2.200 3 5 3s5-1.500 5-3v-4.500"/>',
    berry: '<circle cx="9" cy="14.500" r="3.800"/><circle cx="15.500" cy="14.500" r="3.800"/><circle cx="12" cy="9.500" r="3.500"/><path d="M12 6V3.500c1.500 0 3 .5 3.500 1.500"/>',
    flower: '<circle cx="12" cy="12" r="1.800"/><path d="M12 10.200c-2-1-2-5 0-6.200 2 1.200 2 5.200 0 6.200zM13.800 12c1-2 5-2 6.200 0-1.200 2-5.200 2-6.200 0zM12 13.800c2 1 2 5 0 6.200-2-1.200-2-5.200 0-6.200zM10.200 12c-1 2-5 2-6.200 0 1.200-2 5.200-2 6.200 0z"/>',
    sparkle: '<path d="M12 3c.6 4.500 2.500 6.400 7 7-4.500.6-6.400 2.500-7 7-.6-4.500-2.500-6.400-7-7 4.500-.6 6.400-2.500 7-7zM19 17v4M17 19h4"/>',
    macaron: '<path d="M5 10.500c0-3 3-5 7-5s7 2 7 5zM5 13.500c0 3 3 5 7 5s7-2 7-5zM5 12h14"/>',
    text: '<path d="M4 18l4-12 4 12M5.500 14h5M15 6v12M15 6h3a3 3 0 010 6h-3M15 12h3.500a3 3 0 010 6H15"/>',
    ribbon: '<path d="M12 11c-3-4-7-5-7-2s3 4 7 2zM12 11c3-4 7-5 7-2s-3 4-7 2zM12 11l-3 8M12 11l3 8"/>',
    gift: '<path d="M4 11h16v9H4zM3 8h18v3H3zM12 8v12M12 8C9 8 8 4.500 10 4.500S12 8 12 8zM12 8c3 0 4-3.500 2-3.500S12 8 12 8z"/>',
    cube: '<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM4 7.500l8 4.500 8-4.500M12 12v9"/>',
    camera: '<path d="M4 8h3l1.500-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>'
  };

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function svg(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || ICONS.camera) + '</svg>';
  }
  function placeholder(icon, caption) {
    return '<span class="ph-ill"><span class="ph-ill__ring">' + svg(icon) + '</span>' +
      '<span class="ph-ill__label">Тут буде фото</span><span class="ph-ill__cap">' + esc(caption) + '</span></span>';
  }
  function photo(cfg, tone, icon) {
    return '<span class="photo tone-' + tone + '" data-src="' + esc(cfg.photo) + '" data-alt="' + esc(cfg.alt) + '">' +
      placeholder(icon, cfg.caption) + '</span>';
  }
  function priceText(p) {
    p = String(p || '').trim();
    return (!p || p.indexOf('[') > -1 || /ТУТ/i.test(p)) ? 'ціна за запитом' : 'від ' + p;
  }
  function mountPhotos(root) {
    root.querySelectorAll('.photo[data-src]').forEach(function (el) {
      var src = el.dataset.src;
      if (!src || el.querySelector('img')) return;
      var img = document.createElement('img');
      img.alt = el.dataset.alt || '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('load', function () { el.classList.add('is-loaded'); });
      img.addEventListener('error', function () { img.remove(); });
      img.src = src;
      el.appendChild(img);
    });
  }
  function $(id) { return document.getElementById(id); }

  var heroEl = $('hero-photo');
  if (heroEl && S.hero) {
    heroEl.dataset.src = S.hero.photo || '';
    heroEl.dataset.alt = S.hero.alt || '';
    heroEl.innerHTML = placeholder('cake', S.hero.caption);
  }

  var directions = S.directions || [];
  var dirsEl = $('directions-list');
  dirsEl.innerHTML = directions.map(function (d, i) {
    var pts = (d.points || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');
    return '<article class="dir reveal" id="' + esc(d.id) + '">' +
      '<div class="dir__img">' + photo(d, (i % 4) + 1, d.icon) + '</div>' +
      '<div class="dir__body"><p class="dir__num">0' + (i + 1) + '</p>' +
      '<h3>' + esc(d.name) + '</h3><p class="dir__text">' + esc(d.text) + '</p>' +
      '<ul class="dir__points">' + pts + '</ul>' +
      '<p class="price">' + esc(priceText(d.price)) + '</p>' +
      '<a href="#order" class="link dir__cta" data-direction="' + esc(d.name) + '" data-event="' + esc(d.eventType || '') + '">Замовити <span aria-hidden="true">→</span></a>' +
      '</div></article>';
  }).join('');

  var T = S.training;
  if (T) {
    var tp = (T.points || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');
    var ev = T.event || {};
    $('training-box').innerHTML =
      '<div class="train__media reveal">' + photo(T, 2, 'cap') + '</div>' +
      '<div class="train__body"><p class="eyebrow reveal">' + esc(T.eyebrow) + '</p>' +
      '<h2 id="train-title" class="reveal" style="--i:1">' + esc(T.title) + '</h2>' +
      '<p class="train__text reveal" style="--i:2">' + esc(T.text) + '</p>' +
      '<ul class="dir__points reveal" style="--i:2">' + tp + '</ul>' +
      (ev.title ? '<div class="event reveal" style="--i:3"><p class="event__label">' + esc(ev.label) + '</p>' +
        '<p class="event__title">«' + esc(ev.title) + '»</p><p class="event__dates">' + esc(ev.dates) + '</p>' +
        '<p class="event__price">' + esc(priceText(ev.price)) + '</p>' +
        (ev.example ? '<p class="badge-example badge-example--inline" data-example hidden>' + esc(ev.note || 'Приклад') + '</p>' : '') +
        '<a class="btn" href="#order" data-direction="Навчання" data-event="Інше" data-comment="Хочу на майстер-клас «' + esc(ev.title) + '», ' + esc(ev.dates) + '.">Записатися</a></div>' : '') +
      '</div>';
  }

  $('facts-list').innerHTML = (S.facts || []).map(function (f) {
    return '<li><strong>' + esc(f.big) + '</strong><span>' + esc(f.small) + '</span></li>';
  }).join('');

  var tickWords = directions.map(function (d) { return d.name; }).concat(T ? [T.eyebrow] : []);
  var tickGroup = '';
  for (var r = 0; r < 3; r++) tickWords.forEach(function (w) { tickGroup += '<span>' + esc(w) + '</span>'; });
  $('ticker').innerHTML = '<div class="ticker__group">' + tickGroup + '</div><div class="ticker__group">' + tickGroup + '</div>';

  var fillings = S.fillings || [];
  $('fillings-list').innerHTML = fillings.map(function (f, i) {
    var c = f.colors || ['#F4DCDF', '#8E1B3A', '#FBF6F1'];
    var rows = [0, 1, 0, 2, 0].map(function (k) { return '<span style="background:' + esc(c[k % c.length]) + '"></span>'; }).join('');
    return '<a href="#order" class="tile reveal" style="--i:' + (i % 4) + ';--c1:' + esc(c[0]) + ';--c2:' + esc(c[1]) + '" data-filling="' + esc(f.name) + '">' +
      '<span class="tile__slice" aria-hidden="true">' + rows + '</span>' +
      '<h3>' + esc(f.name) + '</h3><p>' + esc(f.text) + '</p><span class="tile__pick">Обрати →</span></a>';
  }).join('');

  var decor = S.decor || [];
  $('decor-list').innerHTML = decor.map(function (d, i) {
    return '<a href="#order" class="dcard reveal" style="--i:' + (i % 3) + '" data-decor="' + esc(d.name) + '">' +
      '<span class="dcard__icon">' + svg(d.icon) + '</span><h3>' + esc(d.name) + '</h3><p>' + esc(d.text) + '</p></a>';
  }).join('');

  var gallery = S.gallery || [];
  var lightItems = [];
  $('gallery-list').innerHTML = gallery.map(function (g, i) {
    var inner = '<span class="photo tone-' + (g.tone || 1) + '" data-src="' + esc(g.photo) + '" data-alt="' + esc(g.alt) + '">' + placeholder('camera', g.caption) + '</span>';
    var style = '--i:' + (i % 4) + ';--r:' + esc(g.ratio || '1/1');
    if (g.photo) {
      lightItems.push(g);
      return '<li class="reveal" style="' + style + '"><button type="button" class="shot" data-index="' + (lightItems.length - 1) + '" aria-label="Збільшити фото: ' + esc(g.alt) + '">' + inner + '</button></li>';
    }
    return '<li class="reveal" style="' + style + '"><div class="shot">' + inner + '</div></li>';
  }).join('');

  $('steps-list').innerHTML = (S.steps || []).map(function (st, i) {
    return '<li class="step reveal" style="--i:' + i + '"><span class="step__num">0' + (i + 1) + '</span><h3>' + esc(st.title) + '</h3><p>' + esc(st.text) + '</p></li>';
  }).join('');

  var fDirection = $('f-direction');
  var fEvent = $('f-event');
  var fFilling = $('f-filling');
  directions.forEach(function (d) { fDirection.insertAdjacentHTML('beforeend', '<option>' + esc(d.name) + '</option>'); });
  if (T) fDirection.insertAdjacentHTML('beforeend', '<option>Навчання</option>');
  fDirection.insertAdjacentHTML('beforeend', '<option>Інше</option>');
  (S.eventTypes || []).forEach(function (t) { fEvent.insertAdjacentHTML('beforeend', '<option>' + esc(t) + '</option>'); });
  fillings.forEach(function (f) { fFilling.insertAdjacentHTML('beforeend', '<option>' + esc(f.name) + '</option>'); });
  $('f-decor').innerHTML = decor.map(function (d) {
    return '<label class="chip"><input type="checkbox" name="decor" value="' + esc(d.name) + '"><span>' + esc(d.name) + '</span></label>';
  }).join('');

  var C = S.contacts || {};
  function getNick() {
    var n = String(window.TELEGRAM_NICK || '').replace(/^@/, '').trim();
    return (!n || n.indexOf('[') > -1) ? '' : n;
  }
  var nick = getNick();
  var rows = C.phone ? '<p><span>Телефон</span><span class="ph ph--dark">' + esc(C.phone) + '</span></p>' : '';
  rows += nick
    ? '<p><span>Telegram</span><a href="https://t.me/' + encodeURIComponent(nick) + '" target="_blank" rel="noopener">@' + esc(nick) + '</a></p>'
    : '<p><span>Telegram</span><span class="ph ph--dark">@[ТУТ TELEGRAM]</span></p>';
  rows += '<p><span>Instagram</span><a href="' + esc(C.instagramUrl) + '" target="_blank" rel="noopener">' + esc(C.instagramHandle) + '</a></p>';
  [['Адреса', C.address], ['Графік', C.hours]].forEach(function (r) {
    if (r[1]) rows += '<p><span>' + r[0] + '</span><span class="ph ph--dark">' + esc(r[1]) + '</span></p>';
  });
  if (C.delivery) rows += '<p><span>Доставка</span><span>' + esc(C.delivery) + '</span></p>';
  $('contacts-list').innerHTML = rows;

  document.querySelectorAll('[data-example]').forEach(function (el) { el.hidden = !S.showExampleBadges; });
  mountPhotos(document);

  function applyChoice(link) {
    var d = link.dataset;
    if (d.direction) fDirection.value = d.direction;
    if (d.event) fEvent.value = d.event;
    if (d.comment) { var msg = form.querySelector('[name="message"]'); if (!msg.value) msg.value = d.comment; }
    if (d.filling) fFilling.value = d.filling;
    if (d.decor) {
      document.querySelectorAll('input[name="decor"][type="checkbox"]').forEach(function (cb) {
        if (cb.value === d.decor) cb.checked = true;
      });
    }
  }

  var header = document.querySelector('.header');
  var settleTimer = null;

  function targetY(el) {
    if (!el) return 0;
    var offset = header ? header.offsetHeight : 0;
    var y = el.getBoundingClientRect().top + window.pageYOffset - offset;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    return Math.max(0, Math.min(y, max));
  }

  function settle(el, tries) {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(function () {
      var diff = targetY(el) - window.pageYOffset;
      if (Math.abs(diff) > 2 && tries > 0) {
        window.scrollTo({ top: targetY(el), behavior: reduced ? 'auto' : 'smooth' });
        settle(el, tries - 1);
      }
    }, reduced ? 50 : 900);
  }

  function scrollToTarget(el) {
    window.scrollTo({ top: targetY(el), behavior: reduced ? 'auto' : 'smooth' });
    settle(el, 3);
  }

  ['wheel', 'touchstart', 'keydown'].forEach(function (type) {
    window.addEventListener(type, function () { clearTimeout(settleTimer); }, { passive: true });
  });

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    setMenu(false);
    var hash = link.getAttribute('href');
    var isTop = hash === '#top' || hash === '#';
    var el = isTop ? null : document.getElementById(hash.slice(1));
    if (!isTop && !el) return;
    e.preventDefault();
    applyChoice(link);
    if (history.replaceState) history.replaceState(null, '', isTop ? window.location.pathname + window.location.search : hash);
    scrollToTarget(el);
  });

  var burger = document.querySelector('.burger');
  document.addEventListener('touchmove', function (e) {
    if (document.documentElement.classList.contains('menu-open') && !e.target.closest('.nav')) e.preventDefault();
  }, { passive: false });
  var nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    document.documentElement.classList.toggle('menu-open', open);
  }
  burger.addEventListener('click', function () {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });
  window.matchMedia('(min-width: 900px)').addEventListener('change', function () {
    setMenu(false);
  });

  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  var parallax = document.querySelectorAll('[data-parallax]');
  if (parallax.length && !reduced) {
    var ticking = false;
    var update = function () {
      var vh = window.innerHeight;
      parallax.forEach(function (img) {
        var box = img.parentElement.getBoundingClientRect();
        if (box.bottom < 0 || box.top > vh) return;
        var progress = (box.top + box.height / 2 - vh / 2) / vh;
        var shift = Math.max(-1, Math.min(1, progress)) * parseFloat(img.dataset.parallax) * box.height;
        img.style.transform = 'translate3d(0,' + shift.toFixed(1) + 'px,0)';
      });
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }


  var form = $('order-form');
  var statusEl = $('form-status');
  var copyBtn = $('copy-btn');
  var copyTimer = null;

  function fieldOf(name) { return form.querySelector('[name="' + name + '"]'); }
  function setError(input, msg) {
    var field = input.closest('.field');
    field.querySelector('.field__error').textContent = msg || '';
    field.classList.toggle('field--error', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  function validate() {
    var name = fieldOf('name');
    var phone = fieldOf('phone');
    var digits = phone.value.replace(/\D/g, '');
    var bad = null;
    setError(name, '');
    setError(phone, '');
    if (!name.value.trim()) { setError(name, 'Підкажіть, як до вас звертатися'); bad = name; }
    if (!phone.value.trim()) { setError(phone, 'Залиште номер телефону, щоб ми могли зв’язатися'); bad = bad || phone; }
    else if (digits.length < 9) { setError(phone, 'Перевірте номер: має бути щонайменше 9 цифр'); bad = bad || phone; }
    if (bad) bad.focus();
    return !bad;
  }
  ['name', 'phone'].forEach(function (n) {
    fieldOf(n).addEventListener('input', function () { setError(fieldOf(n), ''); });
  });

  function buildText() {
    var lines = ['Нова заявка з сайту Marianna Tomyshch', ''];
    function add(label, value) {
      value = String(value || '').trim();
      if (value) lines.push(label + ': ' + value);
    }
    var date = fieldOf('event_date').value;
    if (date) date = date.split('-').reverse().join('.');
    var decorList = Array.prototype.map.call(form.querySelectorAll('input[name="decor"]:checked'), function (c) { return c.value; });
    add('Ім’я', fieldOf('name').value);
    add('Телефон', fieldOf('phone').value);
    add('Тип події', fieldOf('event_type').value);
    add('Дата події', date);
    add('Напрям', fieldOf('direction').value);
    add('Начинка', fieldOf('filling').value);
    add('Декор', decorList.join(', '));
    add('Коментар', fieldOf('message').value);
    return lines.join('\n');
  }

  function say(msg) { statusEl.textContent = msg; }

  function sendToTelegram() {
    if (!validate()) { say(''); return; }
    var nickNow = getNick();
    if (!nickNow) {
      say('Telegram ще не підключено. Скористайтеся кнопкою «Скопіювати заявку».');
      return;
    }
    var link = document.createElement('a');
    link.href = 'https://t.me/' + encodeURIComponent(nickNow) + '?text=' + encodeURIComponent(buildText());
    link.target = '_blank';
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
    say('Відкриваємо Telegram. Якщо він не відкрився, скопіюйте заявку кнопкою нижче.');
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      area.remove();
      ok ? resolve() : reject();
    });
  }

  copyBtn.addEventListener('click', function () {
    if (!validate()) { say(''); return; }
    copyText(buildText()).then(function () {
      copyBtn.textContent = 'Скопійовано';
      say('Заявку скопійовано. Вставте її в будь-який месенджер.');
      clearTimeout(copyTimer);
      copyTimer = setTimeout(function () { copyBtn.textContent = 'Скопіювати заявку'; }, 2200);
    }, function () {
      say('Не вдалося скопіювати автоматично. Виділіть дані форми вручну.');
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    sendToTelegram();
  });

  var box = $('lightbox');
  var big = box.querySelector('.lightbox__img');
  var current = 0;

  function show(i) {
    current = (i + lightItems.length) % lightItems.length;
    big.src = lightItems[current].photo;
    big.alt = lightItems[current].alt;
  }
  document.querySelectorAll('button.shot').forEach(function (btn) {
    btn.addEventListener('click', function () {
      show(Number(btn.dataset.index));
      if (typeof box.showModal === 'function') box.showModal();
      else box.setAttribute('open', '');
    });
  });
  box.querySelector('.lightbox__close').addEventListener('click', function () { box.close(); });
  box.querySelector('.lightbox__prev').addEventListener('click', function () { show(current - 1); });
  box.querySelector('.lightbox__next').addEventListener('click', function () { show(current + 1); });
  box.addEventListener('click', function (e) {
    if (e.target === box) box.close();
  });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  var date = $('event_date');
  if (date) date.min = new Date().toISOString().slice(0, 10);

  var year = $('year');
  if (year) year.textContent = new Date().getFullYear();
})();
