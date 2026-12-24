// The oriented 4-star graph. Vertices are the arrangements of 1234; a link swaps the first symbol with another.
// Direction follows Fujita's scheme: links 2 and 3 run odd to even, link 4 runs even to odd.
{
  const P = {"1234": [197, 552], "1243": [358, 386], "1324": [103, 348], "1342": [562, 160], "1423": [542, 514], "1432": [338, 140], "2134": [86, 542], "2143": [460, 338], "2314": [214, 358], "2341": [48, 197], "2413": [440, 562], "2431": [252, 103], "3124": [38, 440], "3142": [497, 252], "3214": [262, 460], "3241": [58, 86], "3412": [403, 48], "3421": [242, 214], "4123": [552, 403], "4132": [386, 242], "4213": [348, 497], "4231": [160, 38], "4312": [514, 58], "4321": [140, 262]};
  const V = Object.keys(P), svg = document.getElementById("net"), from = document.getElementById("from"), to = document.getElementById("to"), res = document.getElementById("res");
  const swap = (v, i) => { const s = [...v]; [s[0], s[i]] = [s[i], s[0]]; return s.join(""); };
  const odd = v => { let c = 0; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (v[i] > v[j]) c++; return c % 2 === 1; };
  const allowed = (v, i) => (i < 3) === odd(v);
  const route = (s, t, oneWay) => {
    const prev = { [s]: null }, q = [s];
    for (const u of q) { if (u === t) break; for (let i = 1; i < 4; i++) { const v = swap(u, i); if ((!oneWay || allowed(u, i)) && !(v in prev)) { prev[v] = u; q.push(v); } } }
    const path = [t]; while (prev[path[0]]) path.unshift(prev[path[0]]); return path;
  };
  const line = (a, b, c) => `<line class="${c}" x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"/>`;
  const head = (a, b, c, r) => { const [x, y] = P[a], [X, Y] = P[b], d = Math.atan2(Y - y, X - x) * 180 / Math.PI;
    return `<path class="${c}" transform="translate(${x + (X - x) * .6} ${y + (Y - y) * .6}) rotate(${d})" d="M${r} 0L${-r} ${-r * .8}V${r * .8}Z"/>`; };
  const legs = (p, f) => p.slice(1).map((v, i) => f(p[i], v)).join("");
  const hops = p => p.length === 2 ? "1 hop" : p.length - 1 + " hops";
  const draw = () => {
    const s = from.value, t = to.value, two = route(s, t, false), one = route(s, t, true);
    let h = "";
    for (const v of V) for (let i = 1; i < 4; i++) if (allowed(v, i)) h += line(v, swap(v, i), "e") + head(v, swap(v, i), "a", 5);
    h += legs(two, (a, b) => line(a, b, "two")) + legs(one, (a, b) => line(a, b, "one") + head(a, b, "oa", 8));
    for (const v of V) h += `<g class="n${v === s || v === t ? " end" : one.includes(v) ? " on" : ""}" data-v="${v}"><circle cx="${P[v][0]}" cy="${P[v][1]}" r="20"/><text x="${P[v][0]}" y="${P[v][1]}">${v}</text></g>`;
    svg.innerHTML = h;
    res.innerHTML = s === t ? "<p>Choose two different processors.</p>" :
      `<p><b class="t">Two-way links: ${hops(two)}.</b> ${two.join(" → ")}</p><p><b class="o">One-way links: ${hops(one)}.</b> ${one.join(" → ")}</p>`;
  };
  for (const s of [from, to]) { s.innerHTML = V.map(v => `<option>${v}</option>`).join(""); s.addEventListener("change", draw); }
  from.value = "1234"; to.value = "2134";
  svg.addEventListener("click", e => { const n = e.target.closest(".n"); if (n) { to.value = n.dataset.v; draw(); } });
  draw();
}
