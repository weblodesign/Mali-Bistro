document.addEventListener('DOMContentLoaded', () => {
  const topbar = document.getElementById('topbar');
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const heroVideo = document.getElementById('heroVideo');
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  const demoLinks = document.querySelectorAll('.js-demo-link');
  const langBtns = document.querySelectorAll('.lang__btn');
  const arrowBtns = document.querySelectorAll('.arrow-btn');

  const i18n = {
    sr: {
      nav_home: 'Početna',
      nav_menu: 'Meni',
      nav_gallery: 'Galerija',
      nav_about: 'O nama',
      nav_contact: 'Kontakt',
      hero_kicker: 'Jagodina · Milana Mijalkovića 23',
      hero_title: 'Gde jutro miriše na <em>karamelu i espreso</em>',
      hero_lead: 'Mali gradski bistro sa toplim enterijerom, sezonskim tanjirima i opuštenim ritmom od prvog gutljaja.',
      cta_menu: 'Pogledaj meni',
      hero_badge: '08:00 – 23:00 · Svakog dana',
      about_kicker: '01 / O nama',
      about_title: 'Kafe-bar koji ne žuri',
      about_text: 'Mali Bistro je zamišljen kao produžetak dnevnog boravka – mesto za brzu jutarnju kafu, lagani ručak ili večernje ćaskanje uz čašu vina.',
      about_link: 'Više o priči →',
      menu_kicker: '02 / Izdvojeno iz menija',
      menu_title: 'Selekcija dana',
      menu_cta: 'Ceo meni',
      item1_title: 'Specialty Kafa & Latte',
      item1_desc: 'Baršunasta pena i pun aromatični profil.',
      item2_title: 'Avokado & Jaja na tostu',
      item2_desc: 'Hrskavi hleb, kremasti avokado i začinsko bilje.',
      item3_title: 'Bistro Bowl',
      item3_desc: 'Sveže povrće i domaći dresing u jednoj činiji.',
      item4_title: 'Čokoladni Zalogaj',
      item4_desc: 'Intenzivan kakao završetak uz popodnevnu kafu.',
      reels_kicker: '03 / Reels',
      reels_title: '@restoranmalibistro u pokretu',
      reels_cta: 'Instagram profil',
      reel_1: 'Jutarnja kafa',
      reel_2: 'Doručak uživo',
      reel_3: 'Večernji kutak',
      contact_kicker: 'Kontakt',
      contact_title: 'Milana Mijalkovića 23, Jagodina',
      contact_hours: 'Okvirno radno vreme: svakog dana 08:00 – 23:00.',
      contact_cta: 'Kontakt strana',
      footer_demo: 'Demo prikaz – prikazana je samo početna stranica.',
      footer_copy: '© 2026 Jagodina',
      pages: { menu: 'Meni', gallery: 'Galerija', about: 'O nama', contact: 'Kontakt' },
      toast: (p) => `Demo prikaz – stranica „${p}” je u izradi.`
    },
    en: {
      nav_home: 'Home',
      nav_menu: 'Menu',
      nav_gallery: 'Gallery',
      nav_about: 'About',
      nav_contact: 'Contact',
      hero_kicker: 'Jagodina · 23 Milana Mijalkovića St',
      hero_title: 'Where mornings smell of <em>caramel & espresso</em>',
      hero_lead: 'A neighborhood bistro with warm interiors, seasonal plates, and an unhurried rhythm from the first sip.',
      cta_menu: 'View Menu',
      hero_badge: '08:00 – 23:00 · Daily',
      about_kicker: '01 / About',
      about_title: 'A coffee bar that takes its time',
      about_text: 'Mali Bistro feels like an extension of your living room – built for morning coffee, light lunches, and evening conversation.',
      about_link: 'Read our story →',
      menu_kicker: '02 / Menu Highlights',
      menu_title: 'Daily Edit',
      menu_cta: 'Full Menu',
      item1_title: 'Specialty Coffee & Latte',
      item1_desc: 'Silky microfoam and a rich aromatic finish.',
      item2_title: 'Avo & Eggs on Toast',
      item2_desc: 'Crisp sourdough, ripe avocado, and fresh herbs.',
      item3_title: 'Bistro Bowl',
      item3_desc: 'Crisp greens and house dressing in one bowl.',
      item4_title: 'Cocoa Bite',
      item4_desc: 'Deep chocolate notes made for afternoon coffee.',
      reels_kicker: '03 / Reels',
      reels_title: '@restoranmalibistro in motion',
      reels_cta: 'Instagram Profile',
      reel_1: 'Morning coffee',
      reel_2: 'Live breakfast',
      reel_3: 'Evening nook',
      contact_kicker: 'Contact',
      contact_title: '23 Milana Mijalkovića St, Jagodina',
      contact_hours: 'Approximate hours: daily 08:00 – 23:00.',
      contact_cta: 'Contact Page',
      footer_demo: 'Demo preview – only the homepage is shown.',
      footer_copy: '© 2026 Jagodina',
      pages: { menu: 'Menu', gallery: 'Gallery', about: 'About', contact: 'Contact' },
      toast: (p) => `Demo preview – the "${p}" page is under construction.`
    }
  };

  let lang = 'sr';
  let timer = null;

  function setLang(next) {
    lang = i18n[next] ? next : 'sr';
    document.documentElement.lang = lang;
    const dict = i18n[lang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) {
        if (key === 'hero_title') {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    langBtns.forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang') || 'sr'));
  });

  arrowBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const dir = Number(btn.getAttribute('data-dir') || 1);
      const track = targetId ? document.getElementById(targetId) : null;
      if (!track) return;

      const step = Math.max(240, Math.round(track.clientWidth * 0.82));
      track.scrollBy({ left: dir * step, behavior: 'smooth' });
    });
  });

  function showToast(msg) {
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('is-visible'), 3000);
  }

  demoLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const dict = i18n[lang];
      const page = dict.pages[link.getAttribute('data-page-key') || ''] || '';
      showToast(page ? dict.toast(page) : 'Demo prikaz');
      nav?.classList.remove('is-open');
      burger?.setAttribute('aria-expanded', 'false');
    });
  });

  burger?.addEventListener('click', () => {
    const open = nav?.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(Boolean(open)));
  });

  window.addEventListener('scroll', () => {
    topbar?.classList.toggle('is-scrolled', window.scrollY > 24);
  }, { passive: true });

  if (heroVideo && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroVideo.pause();
    heroVideo.removeAttribute('autoplay');
  }
});