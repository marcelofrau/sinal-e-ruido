// Extras de post: barra de código com "Copiar", Mermaid e KaTeX (os dois só carregam do CDN se a página tiver).
// Chamado no load e pelo desktop.js depois de inserir um post em popup (window.snrEnhance).
(() => {
  "use strict";
  const doc = document;
  const MERMAID = "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";
  const KATEX = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/";
  let mermaidP, katexP;

  const el = (tag, cls, text) => {
    const e = doc.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  };
  const once = (n) => (n.dataset.snr ? false : (n.dataset.snr = "1", true));

  const codeBars = (root) => {
    root.querySelectorAll("div.highlighter-rouge").forEach((box) => { // span/code inline também tem a classe
      if (/\blanguage-mermaid\b/.test(box.className) || !once(box)) return;
      const lang = (box.className.match(/language-([\w+#-]+)/) || [])[1] || "plaintext";
      const bar = el("div", "code-bar");
      bar.append(el("span", "code-lang", lang === "plaintext" ? "TEXTO" : lang.toUpperCase()));
      const btn = el("button", "code-copy", "Copiar");
      btn.type = "button";
      btn.addEventListener("click", () => {
        const code = box.querySelector("code");
        navigator.clipboard?.writeText(code ? code.textContent : "").then(() => {
          btn.textContent = "Copiado!";
          setTimeout(() => (btn.textContent = "Copiar"), 1500);
        }, () => {}); // sem permissão: fica quieto
      });
      bar.append(btn);
      box.prepend(bar);
    });
  };

  const loadMermaid = () => mermaidP ||= import(MERMAID).then((m) => {
    m.default.initialize({
      startOnLoad: false, securityLevel: "strict", theme: "base",
      themeVariables: {
        background: "#FBFAF6", primaryColor: "#FBFAF6", primaryTextColor: "#1F2328", primaryBorderColor: "#000080",
        lineColor: "#000080", secondaryColor: "#eef0f8", tertiaryColor: "#FBFAF6",
        fontFamily: '"IBM Plex Mono", ui-monospace, Consolas, monospace', fontSize: "13px",
      },
    });
    return m.default;
  });

  const mermaids = (root) => {
    // sem lexer no Rouge, o kramdown gera <pre><code class="language-mermaid">: troca o <pre> inteiro
    const blocks = [...root.querySelectorAll(".language-mermaid")].map((n) => n.tagName === "CODE" && n.closest("pre") || n).filter(once);
    if (!blocks.length) return;
    loadMermaid().then(async (mermaid) => {
      for (const b of blocks) {
        const src = b.textContent;
        const fig = el("figure", "mermaid-box");
        const pre = el("pre", "mermaid", src);
        fig.append(pre);
        b.replaceWith(fig);
        try {
          await mermaid.run({ nodes: [pre] });
        } catch (e) {
          b.dataset.snr = "1"; // volta o código-fonte, sem tentar de novo
          fig.replaceWith(b);
          b.after(el("p", "warn", "Não foi possível desenhar o diagrama."));
        }
      }
    }, () => blocks.forEach((b) => b.after(el("p", "warn", "Não foi possível desenhar o diagrama."))));
  };

  const loadKatex = () => katexP ||= new Promise((ok, no) => {
    const css = el("link");
    css.rel = "stylesheet";
    css.href = KATEX + "katex.min.css";
    doc.head.append(css);
    const js = el("script");
    js.src = KATEX + "katex.min.js";
    js.onload = () => ok(window.katex);
    js.onerror = no;
    doc.head.append(js);
  });

  // O kramdown (math_engine mathjax) solta o $$…$$ como texto cru: \(…\) na linha e \[…\] em bloco,
  // sem elemento em volta. Varre os nós de texto do .post-body (fora de código) e embrulha cada fórmula.
  // Retorna [elemento, tex, displayMode].
  const MATH = /\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g;
  const mathItems = (root) => {
    const items = [];
    root.querySelectorAll(".post-body, .page-body").forEach((body) => {
      const walk = doc.createTreeWalker(body, NodeFilter.SHOW_TEXT, {
        acceptNode: (t) => t.parentElement.closest("pre, code, .kdmath, script, style") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
      });
      const texts = [];
      while (walk.nextNode()) if (/\\[[(]/.test(walk.currentNode.data)) texts.push(walk.currentNode);
      for (const t of texts) {
        const frag = doc.createDocumentFragment();
        let last = 0;
        for (const m of t.data.matchAll(MATH)) {
          frag.append(t.data.slice(last, m.index));
          const d = m[1] != null, n = el(d ? "div" : "span", "kdmath");
          n.textContent = m[0];
          frag.append(n);
          items.push([n, (d ? m[1] : m[2]).trim(), d]);
          last = m.index + m[0].length;
        }
        if (!last) continue;
        frag.append(t.data.slice(last));
        t.replaceWith(frag);
      }
    });
    return items;
  };

  const maths = (root) => {
    const items = mathItems(root);
    if (!items.length) return;
    loadKatex().then((katex) => {
      for (const [n, tex, displayMode] of items) katex.render(tex, n, { displayMode, throwOnError: false });
    }, () => {}); // sem rede: o TeX cru continua visível
  };

  window.snrEnhance = (root) => {
    root = root || doc;
    codeBars(root);
    mermaids(root);
    maths(root);
  };
  window.snrEnhance(doc);

  // Visualizador de imagens: clique numa imagem de post/fragmento/microblog abre num <dialog> com zoom e arrasto.
  // Delegado no document, então vale também pra popups e listagens sem precisar do snrEnhance.
  const ZOOMABLE = ":is(.post-body, .post-hero, .fc-body, .micro-body) img:not(a img, .player img)";
  let lb;
  const lightbox = () => {
    if (lb) return lb;
    lb = el("dialog", "lb");
    lb.setAttribute("aria-label", "Visualizador de imagens");
    lb.innerHTML = '<div class="lb-title"><b class="lb-cap"></b>' +
      '<button type="button" data-lb="-" aria-label="Diminuir zoom" title="Diminuir (-)">−</button>' +
      '<button type="button" data-lb="0" aria-label="Ajustar à janela" title="Ajustar (0)">⤢</button>' +
      '<button type="button" data-lb="+" aria-label="Aumentar zoom" title="Aumentar (+)">+</button>' +
      '<button type="button" data-lb="x" aria-label="Fechar" title="Fechar (Esc)">×</button></div>' +
      '<div class="lb-view"><img alt="" draggable="false"></div><p class="lb-foot"><span class="lb-desc"></span><span class="lb-pct"></span></p>';
    doc.body.append(lb);
    const view = lb.querySelector(".lb-view"), img = view.querySelector("img"), pct = lb.querySelector(".lb-pct");
    let z = 1, fit = 1, drag = null, moved = false;
    // z = 1 é "ajustado à janela"; zoom em volta do ponto (cx, cy) da área visível, pra o que está sob o cursor ficar parado
    lb.zoom = (nz, cx = view.clientWidth / 2, cy = view.clientHeight / 2) => {
      const w0 = img.offsetWidth || 1, h0 = img.offsetHeight || 1;
      const rx = (view.scrollLeft + cx - img.offsetLeft) / w0, ry = (view.scrollTop + cy - img.offsetTop) / h0;
      fit = Math.min(view.clientWidth / img.naturalWidth, view.clientHeight / img.naturalHeight, 1);
      z = Math.min(Math.max(nz, 1), 8 / fit); // até 8x o tamanho real
      img.style.width = img.naturalWidth * fit * z + "px";
      view.scrollLeft = img.offsetLeft + rx * img.offsetWidth - cx;
      view.scrollTop = img.offsetTop + ry * img.offsetHeight - cy;
      view.classList.toggle("is-zoomed", z > 1);
      pct.textContent = Math.round(fit * z * 100) + "%";
    };
    const at = e => { const r = view.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    lb.addEventListener("click", e => {
      const act = e.target.closest("[data-lb]")?.dataset.lb;
      if (act === "x" || e.target === lb || (e.target === view && !moved)) lb.close();
      else if (e.target === img && !moved) lb.zoom(z > 1 ? 1 : 2.5, ...at(e));
      else if (act === "+") lb.zoom(z * 1.5);
      else if (act === "-") lb.zoom(z / 1.5);
      else if (act === "0") lb.zoom(1);
    });
    lb.addEventListener("keydown", e => {
      if (e.key === "+" || e.key === "=") lb.zoom(z * 1.5);
      else if (e.key === "-") lb.zoom(z / 1.5);
      else if (e.key === "0") lb.zoom(1);
    });
    // fator proporcional ao delta: a roda do mouse (~100 por clique) e o touchpad (deltas pequenos e contínuos) ficam parecidos
    view.addEventListener("wheel", e => { e.preventDefault(); lb.zoom(z * Math.exp(-e.deltaY * 0.002), ...at(e)); }, { passive: false });
    view.addEventListener("pointerdown", e => {
      moved = false;
      if (z <= 1 || e.button) return;
      drag = { x: e.clientX, y: e.clientY, l: view.scrollLeft, t: view.scrollTop };
    });
    view.addEventListener("pointermove", e => {
      if (!drag) return;
      // captura só quando vira arrasto: capturar no pointerdown mandava o click pra .lb-view, que fecha o visualizador
      if (!moved && Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 3) {
        moved = true;
        view.setPointerCapture(e.pointerId);
        view.classList.add("is-drag");
      }
      if (!moved) return;
      view.scrollLeft = drag.l - (e.clientX - drag.x);
      view.scrollTop = drag.t - (e.clientY - drag.y);
    });
    const end = () => { drag = null; view.classList.remove("is-drag"); };
    view.addEventListener("pointerup", end);
    view.addEventListener("pointercancel", end);
    addEventListener("resize", () => { if (lb.open) lb.zoom(z); });
    return lb;
  };
  doc.addEventListener("click", (e) => {
    const src = e.target.closest?.(ZOOMABLE);
    if (!src) return;
    const box = lightbox(), img = box.querySelector(".lb-view img");
    const cap = src.closest("figure")?.querySelector("figcaption")?.textContent.trim() || src.alt;
    box.querySelector(".lb-cap").textContent = decodeURIComponent(src.currentSrc.split("/").pop().split("?")[0]) + " - Visualizador de imagens";
    box.querySelector(".lb-desc").textContent = cap || "";
    img.alt = src.alt;
    img.style.width = "0px"; // nada de piscar no tamanho real antes de calcular o ajuste
    img.src = src.currentSrc || src.src;
    box.showModal();
    img.decode().then(() => box.zoom(1), () => box.zoom(1));
  });
})();
