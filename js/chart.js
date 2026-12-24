// Upper bounds on the diameter of the oriented n-star graph, from Table 5.1 of the thesis.
{
  const svg = document.getElementById("bounds");
  const L = [["Day and Tripathi, 1993", n => 5 * (n - 2) + 1, "var(--soft)"], ["Fujita, 2013", n => Math.ceil(5 * n / 2) + 2, "var(--blue)"], ["This thesis, 2n + 4", n => 2 * n + 4, "var(--red)"]];
  const draw = () => {
    const w = svg.clientWidth, h = 380, l = 34, r = 12, t = 12, b = 44, x = n => l + (n - 5) / 15 * (w - l - r), y = v => h - b - v / 100 * (h - t - b);
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    let s = "";
    for (let v = 0; v <= 100; v += 25) s += `<line class="g" x1="${l}" x2="${w - r}" y1="${y(v)}" y2="${y(v)}"/><text x="${l - 8}" y="${y(v) + 5}" text-anchor="end">${v}</text>`;
    for (let n = 5; n <= 20; n += 5) s += `<text x="${x(n)}" y="${h - b + 20}" text-anchor="middle">${n}</text>`;
    s += `<text x="${(l + w - r) / 2}" y="${h - 4}" text-anchor="middle">n, the number of symbols</text>`;
    L.forEach(([name, f, c], i) => {
      s += `<polyline class="l" style="stroke:${c}" points="${Array.from({ length: 16 }, (_, k) => x(k + 5) + "," + y(f(k + 5))).join(" ")}"/>`;
      s += `<text x="${l + 12}" y="${t + 20 + i * 22}" style="fill:${c};font-weight:600">${name}: ${f(20)} hops at n = 20</text>`;
    });
    svg.innerHTML = s;
  };
  const ro = new ResizeObserver(draw); ro.observe(svg);
}
