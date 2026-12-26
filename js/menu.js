// The Learning Materials menu opens without JavaScript. This closes it on Escape or a click elsewhere.
{
  const m = document.querySelector("details.menu");
  document.addEventListener("click", e => { if (!m.contains(e.target)) m.open = false; });
  m.addEventListener("focusout", e => { if (e.relatedTarget && !m.contains(e.relatedTarget)) m.open = false; });
  m.addEventListener("keydown", e => { if (e.key === "Escape" && m.open) { m.open = false; m.querySelector("summary").focus(); } });
}
