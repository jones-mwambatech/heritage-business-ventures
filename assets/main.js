(() => {
  'use strict';

  function initHeroSlideshow() {
    const slides = [...document.querySelectorAll('.hero-slide')];
    const dots = [...document.querySelectorAll('.hero-dots button')];
    if (!slides.length) return;
    let index = Math.max(0, slides.findIndex((slide) => slide.classList.contains('active')));
    const show = (next) => {
      index = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
      dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    };
    dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
    if (slides.length > 1) {
      let timer = window.setInterval(() => show(index + 1), 5200);
      const hero = document.querySelector('.hero');
      hero?.addEventListener('mouseenter', () => window.clearInterval(timer));
      hero?.addEventListener('mouseleave', () => {
        window.clearInterval(timer);
        timer = window.setInterval(() => show(index + 1), 5200);
      });
    }
  }

  function initProductCarousel() {
    const track = document.querySelector('.product-track');
    if (!track) return;
    const slides = [...track.querySelectorAll('.product-slide')];
    if (slides.length < 2) return;
    const step = () => slides[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(track).gap) || 20);
    const move = (direction) => {
      const max = track.scrollWidth - track.clientWidth;
      if (direction > 0 && track.scrollLeft >= max - 8) track.scrollTo({left: 0, behavior: 'smooth'});
      else if (direction < 0 && track.scrollLeft <= 8) track.scrollTo({left: max, behavior: 'smooth'});
      else track.scrollBy({left: direction * step(), behavior: 'smooth'});
    };
    document.querySelector('#productNext')?.addEventListener('click', () => move(1));
    document.querySelector('#productPrev')?.addEventListener('click', () => move(-1));
    let timer;
    const pause = () => window.clearInterval(timer);
    const resume = () => { pause(); if (!document.hidden) timer = window.setInterval(() => move(1), 3600); };
    track.addEventListener('mouseenter', pause);
    track.addEventListener('mouseleave', resume);
    track.addEventListener('focusin', pause);
    track.addEventListener('focusout', resume);
    track.addEventListener('touchstart', pause, {passive:true});
    track.addEventListener('touchend', () => window.setTimeout(resume, 1500), {passive:true});
    document.addEventListener('visibilitychange', () => document.hidden ? pause() : resume());
    resume();
  }

  function initWhatsAppForm() {
    const form = document.querySelector('#whatsappForm');
    if (!form) return;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const message = String(data.get('message') || '').trim();
      if (!name || !phone || !message) { window.alert('Please complete your name, phone number and message.'); return; }
      const text = ['Hello Heritage Business Ventures,', '', `My name is ${name}.`, `My phone number: ${phone}.`,
        `Enquiry about: ${String(data.get('interest') || 'General enquiry')}.`, '', message].join('\n');
      window.open(`https://wa.me/260972980066?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    });
  }

  function init() {
    initHeroSlideshow(); initProductCarousel(); initWhatsAppForm();
    const year = document.querySelector('#year');
    if (year) year.textContent = new Date().getFullYear();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
