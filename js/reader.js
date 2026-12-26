// Opens a note's page images in a side panel. Without JavaScript the links open the PDFs directly.
{
  const d = document.getElementById("reader"), all = [...document.querySelectorAll("a[data-n]")], title = d.querySelector("strong"), pages = d.querySelector(".pages");
  const prev = d.querySelector(".prev"), next = d.querySelector(".next"), dl = d.querySelector(".get"), find = document.getElementById("find"), none = document.getElementById("none");
  let at = 0;
  const show = i => {
    at = i; const a = all[i];
    title.textContent = a.textContent; dl.href = a.href; prev.disabled = i === 0; next.disabled = i === all.length - 1;
    pages.replaceChildren(...a.dataset.p.split(" ").map((wh, k) => { const [w, h] = wh.split("x"), m = new Image(+w, +h); m.src = `img/notes/${a.dataset.n}-${k + 1}.webp`; m.alt = `${a.textContent}, ${a.dataset.k || "handwritten"} page ${k + 1}. Download the PDF for a copy to keep.`; m.style.maxWidth = Math.min(w, 860) + "px"; return m; }));
    history.replaceState(null, "", "#" + a.id);
    if (!d.open) d.showModal(); d.scrollTop = 0;
  };
  all.forEach((a, i) => a.addEventListener("click", e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); show(i); }));
  prev.onclick = () => show(at - 1); next.onclick = () => show(at + 1); d.querySelector(".close").onclick = () => d.close();
  d.addEventListener("click", e => { if (e.target === d) d.close(); });
  d.addEventListener("keydown", e => { if (e.key === "ArrowLeft" && at > 0) show(at - 1); if (e.key === "ArrowRight" && at < all.length - 1) show(at + 1); });
  d.addEventListener("close", () => { history.replaceState(null, "", location.pathname); all[at].focus(); });
  const open = () => { const i = all.findIndex(a => "#" + a.id === location.hash); if (i >= 0) show(i); };
  addEventListener("hashchange", open); open();
  find.addEventListener("input", () => {
    const q = find.value.trim().toLowerCase(); let hits = 0;
    for (const m of document.querySelectorAll(".mod")) {
      let inMod = 0;
      for (const g of m.querySelectorAll(".grp")) { const whole = g.querySelector("h3").textContent.toLowerCase().includes(q); let n = 0;
        for (const li of g.querySelectorAll("li")) { const ok = whole || li.firstElementChild.textContent.toLowerCase().includes(q); li.hidden = !ok; n += ok; }
        g.hidden = !n; inMod += n; }
      m.hidden = !inMod; hits += inMod;
    }
    none.hidden = hits > 0;
  });
}
