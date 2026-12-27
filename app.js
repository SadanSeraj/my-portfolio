/* typing effect */
const roles = [
  "Full-Stack Developer",
  "ASP.NET Core Engineer",
  "React Enthusiast",
  "Problem Solver",
];
let r = 0,
  c = 0,
  d = false;
const el = document.getElementById("t");
(function type() {
  const w = roles[r];
  c += d ? -1 : 1;
  el.textContent = w.slice(0, c);
  let s = d ? 35 : 75;
  if (!d && c === w.length) {
    d = true;
    s = 1400;
  } else if (d && c === 0) {
    d = false;
    r = (r + 1) % roles.length;
    s = 300;
  }
  setTimeout(type, s);
})();

/* reveal on scroll (falls back to showing everything on very old browsers) */
if (!("IntersectionObserver" in window)) {
  document.querySelectorAll(".rv").forEach((n) => n.classList.add("in"));
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
  };
}
const io = new IntersectionObserver(
  (es) =>
    es.forEach((x) => {
      if (x.isIntersecting) {
        x.target.classList.add("in");
        io.unobserve(x.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".rv").forEach((n) => io.observe(n));

/* animated counters */
document.querySelectorAll("[data-n]").forEach((n) => {
  const t = +n.dataset.n,
    f = t % 1;
  let v = 0;
  const k = setInterval(() => {
    v += t / 40;
    if (v >= t) {
      v = t;
      clearInterval(k);
    }
    n.textContent = f ? v.toFixed(2) : Math.round(v);
  }, 30);
});

/* mobile menu */
const mb = document.querySelector(".mb"),
  nv = document.getElementById("nav");
const setM = (o) => {
  nv.classList.toggle("open", o);
  mb.setAttribute("aria-expanded", String(o));
  mb.setAttribute("aria-label", o ? "Close menu" : "Open menu");
};
mb.addEventListener("click", (e) => {
  e.stopPropagation();
  setM(!nv.classList.contains("open"));
});
nv.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => setM(false)),
);
document.addEventListener("click", (e) => {
  if (!nv.contains(e.target)) setM(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setM(false);
});
window.addEventListener("resize", () => {
  if (innerWidth > 700) setM(false);
});

/* highlight the current section in the menu */
const nl = [...nv.querySelectorAll("a")];
const so = new IntersectionObserver(
  (es) =>
    es.forEach((x) => {
      if (x.isIntersecting)
        nl.forEach((l) =>
          l.classList.toggle(
            "on",
            l.getAttribute("href") === "#" + x.target.id,
          ),
        );
    }),
  { rootMargin: "-45% 0px -50% 0px" },
);
document.querySelectorAll("section[id]").forEach((s) => so.observe(s));

/* scroll progress bar */
const prog = document.getElementById("prog");
const onScroll = () => {
  const h = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform =
    "scaleX(" + (h > 0 ? Math.min(1, scrollY / h) : 0) + ")";
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* card spotlight that follows the mouse (desktop only) */
if (matchMedia("(hover:hover)").matches) {
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const b = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - b.left + "px");
      card.style.setProperty("--my", e.clientY - b.top + "px");
    });
  });
}
