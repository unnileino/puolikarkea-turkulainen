{
  const q = document.getElementById("haku"), bs = [...document.querySelectorAll(".suodin button")], ls = [...document.querySelectorAll(".lista li")];
  let luokka = "";
  const suodata = () => {
    const h = (q?.value || "").trim().toLocaleLowerCase("fi"); let n = 0;
    for (const l of ls) { const ok = (!luokka || l.dataset.l === luokka) && l.dataset.h.toLocaleLowerCase("fi").includes(h); l.hidden = !ok; n += ok; }
    const t = document.querySelector(".tyhja"); if (t) t.hidden = n > 0;
  };
  const valitse = (b) => { luokka = b.dataset.l; for (const x of bs) x.setAttribute("aria-pressed", x === b); suodata(); };
  q?.addEventListener("input", suodata);
  for (const b of bs) b.addEventListener("click", () => valitse(b));
  // Menu links such as /#luokka-kala open the front page with that category.
  const avaa = () => { const b = bs.find((x) => x.dataset.s === location.hash.slice(1)); if (b) { if (q) q.value = ""; valitse(b); setTimeout(() => document.getElementById("reseptit").scrollIntoView(), 50); } };
  addEventListener("hashchange", avaa); avaa();
  const alas = document.querySelector(".alas"), nappi = alas?.querySelector("button");
  const auki = (on) => { alas.classList.toggle("auki", on); nappi.setAttribute("aria-expanded", on); };
  if (alas) {
    nappi.addEventListener("click", (e) => auki(e.pointerType === "mouse" || !alas.classList.contains("auki")));
    alas.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") auki(true); });
    alas.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") auki(false); });
    alas.addEventListener("click", (e) => { if (e.target.closest("a")) { auki(false); if (e.target.closest("a").hash === location.hash) avaa(); } });
    addEventListener("keydown", (e) => { if (e.key === "Escape" && alas.classList.contains("auki")) { auki(false); nappi.focus(); } });
    addEventListener("click", (e) => { if (!alas.contains(e.target)) auki(false); });
  }
  // The magnifier in the menu puts the cursor in the search box.
  const hae = () => { if (location.hash === "#haku") setTimeout(() => { q?.scrollIntoView({ block: "center" }); q?.focus({ preventScroll: true }); }, 50); };
  addEventListener("hashchange", hae); hae();
  document.querySelector(".etsi")?.addEventListener("click", hae);
  for (const t of document.querySelectorAll(".tulosta")) { t.hidden = window.self !== window.top; t.addEventListener("click", () => print()); }
  document.querySelector(".ylos")?.addEventListener("click", (e) => { e.preventDefault(); scrollTo({ top: 0 }); });
}
