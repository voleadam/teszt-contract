const menu=document.querySelector('.menu'),links=document.querySelector('.links');menu.addEventListener('click',()=>{let open=links.classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'Menü bezárása':'Menü megnyitása')});links.addEventListener('click',e=>{if(e.target.closest('a')){links.classList.remove('open');menu.setAttribute('aria-expanded','false')}});const area=document.querySelector('#area'),pack=document.querySelector('#package'),estimate=document.querySelector('#estimate');function calculate(){let n=Number(area.value);estimate.textContent=n>0&&n<=1000?new Intl.NumberFormat('hu-HU').format(n*Number(pack.value))+' Ft':'Adjon meg 1–1000 m²-t'}area.addEventListener('input',calculate);pack.addEventListener('change',calculate);

// Reveal matching groups once as they enter the viewport, with short staggered delays.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const groups = [
    ['.hero-copy > .script, .hero-copy > h1, .hero-copy > p, .hero-copy > .actions', true],
    ['.hero-note', true],
    ['.intro > div, .section-head > div, .section-head > p', false],
    ['.service-grid article, .audience-grid > *, .project-grid article, .steps article', false],
    ['.residential .split > div, .commercial .split > div, .faq .split > div', false],
    ['.contact > *', false]
  ];
  const targets = new Set();
  groups.forEach(([selector, hero]) => {
    document.querySelectorAll(selector).forEach(element => {
      if (targets.has(element)) return;
      targets.add(element);
      element.classList.add('reveal');
      if (hero) element.classList.add('hero-reveal');
      const siblings = Array.from(element.parentElement.children).filter(sibling => sibling.matches(selector));
      element.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(element) * 90, 350)}ms`);
    });
  });
  document.documentElement.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .2 });
  targets.forEach(element => observer.observe(element));
}
