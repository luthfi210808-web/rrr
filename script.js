(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;

  /* Tema (dark / light) */
  const setTheme = (t) => {
    root.dataset.theme = t;
    const icon = $('#theme i');
    if (icon) icon.setAttribute('data-lucide', t === 'dark' ? 'sun' : 'moon');
    if (window.lucide) lucide.createIcons();
  };
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) { /* storage tidak tersedia */ }
  const initial = saved || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  root.dataset.theme = initial;

  window.addEventListener('DOMContentLoaded', () => {
    setTheme(initial);

    $('#theme').addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      setTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) { /* abaikan */ }
    });

    $('#year').textContent = new Date().getFullYear();

    /* Menu mobile */
    const menu = $('#menu'), burger = $('#burger');
    const toggleMenu = (open) => {
      menu.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open);
    };
    burger.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
    $$('a', menu).forEach((a) => a.addEventListener('click', () => toggleMenu(false)));

    /* Navbar: bayangan saat scroll + tombol kembali ke atas */
    const nav = $('#nav');
    const onScroll = () => nav.classList.toggle('scrolled', scrollY > 10);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    $('#top').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

    /* Scroll reveal */
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    $$('.reveal').forEach((el) => io.observe(el));

    /* Indikator menu aktif */
    const links = $$('a', menu), indicator = $('#indicator');
    const moveIndicator = (a) => {
      if (!a) return;
      indicator.style.left = a.offsetLeft + 'px';
      indicator.style.width = a.offsetWidth + 'px';
    };
    const setActive = (id) => {
      links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
      moveIndicator(links.find((a) => a.classList.contains('active')));
    };
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => spy.observe(s));
    addEventListener('resize', () => moveIndicator(links.find((a) => a.classList.contains('active'))));

    /* Download CV: cek apakah file sudah ada */
    $('#cv').addEventListener('click', async (e) => {
      e.preventDefault();
      const href = e.currentTarget.getAttribute('href');
      try {
        const res = await fetch(href, { method: 'HEAD' });
        if (!res.ok) throw new Error('missing');
        const a = document.createElement('a');
        a.href = href; a.download = 'CV-Raihan-Fatahillah-C.pdf';
        document.body.appendChild(a); a.click(); a.remove();
      } catch (err) {
        alert('File CV belum tersedia. Letakkan cv.pdf di folder assets/ lalu coba lagi.');
      }
    });

    /* Validasi form kontak */
    const form = $('#form'), status = $('#status');
    const rules = {
      name: (v) => (v.trim().length >= 2 ? '' : 'Isi nama minimal 2 karakter.'),
      email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Masukkan alamat email yang valid.'),
      message: (v) => (v.trim().length >= 10 ? '' : 'Tulis pesan minimal 10 karakter.')
    };
    const check = (field) => {
      const msg = rules[field.name](field.value);
      field.classList.toggle('invalid', !!msg);
      field.nextElementSibling.textContent = msg;
      return !msg;
    };
    $$('input,textarea', form).forEach((f) => f.addEventListener('input', () => check(f)));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const valid = $$('input,textarea', form).map(check).every(Boolean);
      status.classList.toggle('ok', valid);
      status.textContent = valid
        ? 'Data valid. Pesan belum terkirim karena form belum terhubung ke layanan pengiriman (Formspree, Web3Forms, atau backend).'
        : 'Periksa kembali kolom yang ditandai.';
    });
  });

  window.addEventListener('load', () => {
    const l = $('#loader');
    setTimeout(() => l && l.classList.add('done'), 350);
  });
})();
