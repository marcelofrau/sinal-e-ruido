// Ruído Branco: sorteia o mascote de cada balão (nunca o mesmo duas vezes seguidas) e faz o balão aparecer ao rolar.
(() => {
  const list = document.querySelector(".micro-list[data-mascots]");
  if (!list) return;
  const names = list.dataset.mascots.split(",");
  let last = "";
  list.querySelectorAll(".micro").forEach(el => {
    const pool = names.filter(n => n !== last);
    last = pool[Math.floor(Math.random() * pool.length)];
    const img = el.querySelector(".micro-mascot");
    img.src = img.src.replace(/[^/]+\.png$/, last + ".png");
  });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }), { threshold: .15 });
  list.classList.add("is-ready");
  list.querySelectorAll(".micro").forEach(el => io.observe(el));
})();
