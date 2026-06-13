import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import bowlBlueberry from "@/assets/bowl-blueberry.png";
import bowlStrawberry from "@/assets/bowl-strawberry.png";
import bowlChocolate from "@/assets/bowl-chocolate.png";
import bowlBlackberry from "@/assets/bowl-blackberry.png";
import ingBlueberry1 from "@/assets/ing-blueberry-1.png";
import ingBlueberry2 from "@/assets/ing-blueberry-2.png";
import ingBlueberry3 from "@/assets/ing-blueberry-3.png";
import ingStrawberry1 from "@/assets/ing-strawberry-1.png";
import ingStrawberry2 from "@/assets/ing-strawberry-2.png";
import ingStrawberry3 from "@/assets/ing-strawberry-3.png";
import ingChocolate1 from "@/assets/ing-chocolate-1.png";
import ingChocolate2 from "@/assets/ing-chocolate-2.png";
import ingChocolate3 from "@/assets/ing-chocolate-3.png";
import ingBlackberry1 from "@/assets/ing-blackberry-1.png";
import ingBlackberry2 from "@/assets/ing-blackberry-2.png";
import ingBlackberry3 from "@/assets/ing-blackberry-3.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Freshify — Real Fruit. Real Flavour." },
      {
        name: "description",
        content:
          "Freshify smoothie bowls — handcrafted from premium whole ingredients. Four flavours, zero fillers.",
      },
      { property: "og:title", content: "Freshify — Real Fruit. Real Flavour." },
      {
        property: "og:description",
        content:
          "Freshify smoothie bowls — handcrafted from premium whole ingredients. Four flavours, zero fillers.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: Freshify,
});

type Flavour = {
  key: string;
  flavour: string;
  name: string;
  desc: string;
  price: string;
  bowl: string;
  ings: [string, string, string];
  bg: string;
  cardBg: string;
};

const SLIDES: Flavour[] = [
  {
    key: "blueberry",
    flavour: "BLUEBERRY",
    name: "Berry Pure",
    desc: "Fresh blueberries blended with almond milk, topped with chia seeds and toasted coconut flakes.",
    price: "$14",
    bowl: bowlBlueberry,
    ings: [ingBlueberry1, ingBlueberry2, ingBlueberry3],
    bg: "radial-gradient(ellipse at 50% 50%, #7078A6 0%, #2E2951 100%)",
    cardBg: "radial-gradient(ellipse at 50% 110%, #7078A6 0%, #1c1840 100%)",
  },
  {
    key: "strawberry",
    flavour: "STRAWBERRY",
    name: "Pink Bliss",
    desc: "Sun-ripened strawberries with banana, shredded coconut and a drizzle of raw honey.",
    price: "$15",
    bowl: bowlStrawberry,
    ings: [ingStrawberry1, ingStrawberry2, ingStrawberry3],
    bg: "radial-gradient(ellipse at 50% 50%, #C94040 0%, #6B1515 100%)",
    cardBg: "radial-gradient(ellipse at 50% 110%, #C94040 0%, #420c0c 100%)",
  },
  {
    key: "chocolate",
    flavour: "CHOCOLATE",
    name: "Cocoa Crush",
    desc: "Rich cacao smoothie base topped with sliced banana, roasted almonds and coconut flakes.",
    price: "$13",
    bowl: bowlChocolate,
    ings: [ingChocolate1, ingChocolate2, ingChocolate3],
    bg: "radial-gradient(ellipse at 50% 50%, #B07C40 0%, #4A2A10 100%)",
    cardBg: "radial-gradient(ellipse at 50% 110%, #B07C40 0%, #2e1907 100%)",
  },
  {
    key: "blackberry",
    flavour: "BLACKBERRY",
    name: "Dark Berry",
    desc: "Wild blackberries with coconut cream, pine nuts, chia seeds and toasted almond slivers.",
    price: "$16",
    bowl: bowlBlackberry,
    ings: [ingBlackberry1, ingBlackberry2, ingBlackberry3],
    bg: "radial-gradient(ellipse at 50% 50%, #8A3878 0%, #3A0F50 100%)",
    cardBg: "radial-gradient(ellipse at 50% 110%, #8A3878 0%, #250730 100%)",
  },
];

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "shop", label: "Shop" },
  { id: "contact", label: "Contact" },
];

function Freshify() {
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const bgARef = useRef<HTMLDivElement | null>(null);
  const bgBRef = useRef<HTMLDivElement | null>(null);
  const activeBgRef = useRef<"a" | "b">("a");
  const currentRef = useRef(0);
  const animatingRef = useRef(false);
  const [counter, setCounter] = useState(1);
  const [activeNav, setActiveNav] = useState("home");

  // Init: first slide active, bg-a painted
  useEffect(() => {
    slideRefs.current.forEach((s, i) => {
      if (!s) return;
      s.classList.remove("active", "enter-left", "enter-right", "exit-left", "exit-right");
      if (i === 0) s.classList.add("active");
    });
    if (bgARef.current) {
      bgARef.current.style.background = SLIDES[0].bg;
      bgARef.current.style.opacity = "1";
    }
    if (bgBRef.current) bgBRef.current.style.opacity = "0";
  }, []);

  function setBackground(index: number) {
    const grad = SLIDES[index].bg;
    const a = bgARef.current;
    const b = bgBRef.current;
    if (!a || !b) return;
    if (activeBgRef.current === "a") {
      b.style.background = grad;
      b.style.opacity = "1";
      a.style.opacity = "0";
      activeBgRef.current = "b";
    } else {
      a.style.background = grad;
      a.style.opacity = "1";
      b.style.opacity = "0";
      activeBgRef.current = "a";
    }
  }

  function goTo(next: number, direction: "next" | "prev") {
    const current = currentRef.current;
    if (animatingRef.current || next === current) return;
    if (next < 0) next = SLIDES.length - 1;
    if (next >= SLIDES.length) next = 0;
    const currSlide = slideRefs.current[current];
    const nextSlide = slideRefs.current[next];
    if (!currSlide || !nextSlide) return;
    animatingRef.current = true;
    const enterClass = direction === "next" ? "enter-right" : "enter-left";
    const exitClass = direction === "next" ? "exit-left" : "exit-right";

    const anims = nextSlide.querySelectorAll<HTMLElement>(".anim");
    anims.forEach((el) => (el.style.transition = "none"));
    nextSlide.classList.remove("active", "exit-left", "exit-right");
    nextSlide.classList.add(enterClass);

    // force reflow
    void nextSlide.offsetHeight;

    requestAnimationFrame(() => {
      anims.forEach((el) => (el.style.transition = ""));
      currSlide.classList.remove("active");
      currSlide.classList.add(exitClass);
      nextSlide.classList.remove(enterClass);
      nextSlide.classList.add("active");
      setBackground(next);
      setCounter(next + 1);
      currentRef.current = next;
      window.setTimeout(() => {
        currSlide.classList.remove(exitClass);
        animatingRef.current = false;
      }, 850);
    });
  }

  // Keyboard nav
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goTo(currentRef.current + 1, "next");
      if (e.key === "ArrowLeft") goTo(currentRef.current - 1, "prev");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Scroll spy
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      const sections = NAV.map((n) => document.getElementById(n.id)).filter(
        (el): el is HTMLElement => !!el,
      );
      let cur = NAV[0].id;
      for (const s of sections) {
        if (s.offsetTop <= y) cur = s.id;
      }
      setActiveNav(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll reveal
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const total = SLIDES.length;

  return (
    <>
      <style>{CSS}</style>

      <div id="bg-a" ref={bgARef} className="fresh-bg" />
      <div id="bg-b" ref={bgBRef} className="fresh-bg" />

<nav className="site-nav">
        <a href="#home" className="brand">FRESHFRU</a>
        <div className="pill-nav">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={activeNav === n.id ? "pill-link active" : "pill-link"}
            >
              {n.label}
            </a>
          ))}
        </div>
        <button className="user-icon" aria-label="Account">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
          </svg>
        </button>
      </nav>

      <section id="home" className="hero">
        <div className="slider">
          {SLIDES.map((s, i) => (
            <div
              key={s.key}
              className="slide"
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
            >
              <h1 className="slide-title title-anim anim">{s.flavour}</h1>
              <img className="bowl bowl-anim anim" src={s.bowl} alt={`${s.name} smoothie bowl`} />
              <img className="ingredient ing-1 anim" src={s.ings[0]} alt="" />
              <img className="ingredient ing-2 anim" src={s.ings[1]} alt="" />
              <img className="ingredient ing-3 anim" src={s.ings[2]} alt="" />
              <div className="slide-content content-anim anim">
                <div className="slide-name">{s.name}</div>
                <p className="slide-desc">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="slide-nav">
          <div className="counter">
            {String(counter).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </div>
          <button
            className="arrow"
            aria-label="Previous"
            onClick={() => goTo(currentRef.current - 1, "prev")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            className="arrow"
            aria-label="Next"
            onClick={() => goTo(currentRef.current + 1, "next")}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>

        <a href="#about" className="scroll-hint">
          <span>Discover</span>
          <span className="chev">↓</span>
        </a>
      </section>

      <section id="about" className="about">
        <span className="pill reveal">
          <span className="dot" /> CRAFTED WITH CARE
        </span>
        <h2 className="about-title reveal reveal-d1">
          REAL FRUIT.
          <br />
          REAL FLAVOUR.
        </h2>
        <p className="about-sub reveal reveal-d2">
          Every bowl is built from scratch with premium whole ingredients. No fillers, no
          shortcuts — just pure smoothie goodness in every spoonful.
        </p>
        <div className="stats reveal reveal-d3">
          <div className="stat">
            <div className="stat-num">100%</div>
            <div className="stat-label">NATURAL</div>
          </div>
          <div className="stat">
            <div className="stat-num">4</div>
            <div className="stat-label">FLAVOURS</div>
          </div>
          <div className="stat">
            <div className="stat-num">0</div>
            <div className="stat-label">FILLERS</div>
          </div>
        </div>
      </section>

      <section id="shop" className="menu">
        <div className="menu-head">
          <h2 className="reveal">THE BOWLS</h2>
          <p className="reveal reveal-d1">
            Pick your flavour. Every bowl is handcrafted fresh to order.
          </p>
        </div>
        <div className="menu-grid">
          {SLIDES.map((s, i) => (
            <article
              key={s.key}
              className={`bowl-card reveal reveal-d${i + 1}`}
              style={{ background: s.cardBg }}
            >
              <div className="card-top">
                <div className="card-label">SMOOTHIE BOWL</div>
                <div className="card-name">{s.name}</div>
                <div className="card-flav">{s.flavour}</div>
              </div>
              <img className="card-bowl" src={s.bowl} alt={s.name} loading="lazy" />
              <div className="card-bottom">
                <div className="card-price">{s.price}</div>
                <button className="order-btn">Order Now</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer id="contact" className="site-footer">
        <div className="footer-row">
          <div className="foot-left">
            <div className="foot-brand">FRESHIFY</div>
            <p className="foot-tag">Made with love and real blueberries.</p>
          </div>
          <div className="foot-links">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </div>
          <div className="foot-copy">© 2026 FRESHFRU. All rights reserved.</div>
        </div>
      </footer>
    </>
  );
}

const CSS = `
html, body { background: #0d0a1e; }
body { overflow-x: hidden; font-family: 'Inter', system-ui, sans-serif; color: #fff; }

.fresh-bg {
  position: fixed; inset: 0; z-index: 0;
  transition: opacity 0.85s ease;
  pointer-events: none;
}

/* NAV */
nav.site-nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 200;
  display: flex; align-items: center; justify-content: space-between;
  padding: 22px 40px;
}
nav.site-nav .brand {
  font-family: 'Inter', sans-serif; font-weight: 600; font-size: 18px;
  letter-spacing: 0.18em; color: #fff; text-decoration: none;
}
.pill-nav {
  display: flex; gap: 4px;
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255,255,255,0.1);
  padding: 6px; border-radius: 999px;
}
.pill-link {
  font-size: 13px; font-weight: 500; letter-spacing: 0.02em;
  color: rgba(255,255,255,0.7);
  padding: 9px 18px; border-radius: 999px; text-decoration: none;
  transition: color 0.25s ease, background 0.25s ease;
}
.pill-link:hover { color: #fff; }
.pill-link.active { background: rgba(255,255,255,0.18); color: #fff; }
.user-icon {
  width: 42px; height: 42px; border-radius: 50%;
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255,255,255,0.1);
  color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer;
}

/* HERO */
.hero { position: relative; height: 100vh; overflow: hidden; z-index: 1; }
.slider { position: absolute; inset: 0; }
.slide { position: absolute; inset: 0; pointer-events: none; }
.slide.active { pointer-events: auto; }

.slide-title {
  position: absolute; left: 50%; top: 50%; transform: translate(-50%, -55%);
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(100px, 15.5vw, 230px);
  line-height: 0.9; letter-spacing: 0.01em;
  color: #fff; white-space: nowrap; pointer-events: none;
  text-align: center; margin: 0;
}
.bowl {
  position: absolute; left: 50%; top: 48%;
  width: clamp(280px, 37vw, 550px); height: auto;
  transform: translate(-50%, -50%);
  filter: drop-shadow(0 50px 60px rgba(0,0,0,0.45));
  z-index: 3; pointer-events: none;
}
.ingredient { position: absolute; height: auto; filter: drop-shadow(0 18px 22px rgba(0,0,0,0.4)); z-index: 2; pointer-events: none; }
.ing-1 { top: 11%; left: 7%;   width: clamp(90px, 10vw, 148px); }
.ing-2 { top: 8%;  right: 8%;  width: clamp(80px, 9vw, 130px); }
.ing-3 { bottom: 20%; right: 22%; width: clamp(65px, 7vw, 105px); }

.slide-content {
  position: absolute; bottom: 62px; left: 60px; max-width: 360px; z-index: 4;
}
.slide-name {
  font-family: 'Bebas Neue', sans-serif; font-size: 28px; letter-spacing: 0.05em;
  margin-bottom: 8px;
}
.slide-desc { font-size: 13px; line-height: 1.6; color: rgba(255,255,255,0.75); margin: 0; }

/* slide nav */
.slide-nav {
  position: absolute; bottom: 58px; right: 58px; z-index: 5;
  display: flex; align-items: center; gap: 14px;
}
.counter { font-size: 13px; letter-spacing: 0.18em; color: rgba(255,255,255,0.85); margin-right: 6px; }
.arrow {
  width: 50px; height: 50px; border-radius: 50%;
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255,255,255,0.18);
  color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer;
  transition: background 0.25s ease, transform 0.25s ease;
}
.arrow:hover { background: rgba(255,255,255,0.18); transform: scale(1.05); }

.scroll-hint {
  position: absolute; bottom: 38px; left: 50%; transform: translateX(-50%);
  z-index: 5; display: flex; flex-direction: column; align-items: center; gap: 4px;
  font-size: 11px; letter-spacing: 0.25em; color: rgba(255,255,255,0.55);
  text-decoration: none;
}
.scroll-hint .chev { font-size: 16px; animation: bounce 1.8s ease-in-out infinite; }
@keyframes bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(6px); } }

/* ANIMATION SYSTEM (from spec) */
.anim { opacity: 0; transition: transform 0.85s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.55s ease; }
.ingredient.anim { transition: transform 0.9s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.55s ease; }

.ing-1 { transform: rotate(-20deg); }
.ing-2 { transform: rotate(15deg); }
.ing-3 { transform: rotate(-12deg); }

.slide.active .title-anim   { opacity: 1; transform: translate(-50%, -55%) translateX(0); }
.slide.active .bowl-anim    { opacity: 1; transform: translate(-50%, -50%) rotate(0deg); }
.slide.active .content-anim { opacity: 1; transform: translateX(0); }
.slide.active .ing-1 { opacity: 1; transform: rotate(-20deg) translateY(0); }
.slide.active .ing-2 { opacity: 1; transform: rotate(15deg)  translateY(0); }
.slide.active .ing-3 { opacity: 1; transform: rotate(-12deg) translateY(0); }
.slide.active .title-anim   { transition-delay: 0s; }
.slide.active .content-anim { transition-delay: 0.04s; }
.slide.active .bowl-anim    { transition-delay: 0.07s; }
.slide.active .ing-1        { transition-delay: 0.3s; }
.slide.active .ing-2        { transition-delay: 0.38s; }
.slide.active .ing-3        { transition-delay: 0.46s; }

.slide.enter-right .title-anim   { opacity: 0; transform: translate(-50%, -55%) translateX(65vw); }
.slide.enter-right .bowl-anim    { opacity: 0; transform: translate(-50%, -50%) translateX(72vw) rotate(35deg); }
.slide.enter-right .content-anim { opacity: 0; transform: translateX(55vw); }
.slide.enter-right .ing-1 { opacity: 0; transform: rotate(-20deg) translateY(-90vh); }
.slide.enter-right .ing-2 { opacity: 0; transform: rotate(15deg)  translateY(-90vh); }
.slide.enter-right .ing-3 { opacity: 0; transform: rotate(-12deg) translateY(-90vh); }

.slide.enter-left .title-anim   { opacity: 0; transform: translate(-50%, -55%) translateX(-65vw); }
.slide.enter-left .bowl-anim    { opacity: 0; transform: translate(-50%, -50%) translateX(-72vw) rotate(-35deg); }
.slide.enter-left .content-anim { opacity: 0; transform: translateX(-55vw); }
.slide.enter-left .ing-1 { opacity: 0; transform: rotate(-20deg) translateY(-90vh); }
.slide.enter-left .ing-2 { opacity: 0; transform: rotate(15deg)  translateY(-90vh); }
.slide.enter-left .ing-3 { opacity: 0; transform: rotate(-12deg) translateY(-90vh); }

.slide.exit-left .title-anim,
.slide.exit-left .bowl-anim,
.slide.exit-left .content-anim {
  transition: transform 0.5s cubic-bezier(0.4, 0, 1, 1), opacity 0.4s ease-in;
}
.slide.exit-left .ingredient.anim {
  transition: transform 0.42s cubic-bezier(0.4, 0, 1, 1), opacity 0.32s ease-in;
}
.slide.exit-left .title-anim   { opacity: 0; transform: translate(-50%, -55%) translateX(-55vw); }
.slide.exit-left .bowl-anim    { opacity: 0; transform: translate(-50%, -50%) translateX(-60vw) rotate(-30deg); }
.slide.exit-left .content-anim { opacity: 0; transform: translateX(-45vw); }
.slide.exit-left .ing-1 { opacity: 0; transform: rotate(-20deg) translateY(-110vh); }
.slide.exit-left .ing-2 { opacity: 0; transform: rotate(15deg)  translateY(-110vh); }
.slide.exit-left .ing-3 { opacity: 0; transform: rotate(-12deg) translateY(-110vh); }

.slide.exit-right .title-anim,
.slide.exit-right .bowl-anim,
.slide.exit-right .content-anim {
  transition: transform 0.5s cubic-bezier(0.4, 0, 1, 1), opacity 0.4s ease-in;
}
.slide.exit-right .ingredient.anim {
  transition: transform 0.42s cubic-bezier(0.4, 0, 1, 1), opacity 0.32s ease-in;
}
.slide.exit-right .title-anim   { opacity: 0; transform: translate(-50%, -55%) translateX(55vw); }
.slide.exit-right .bowl-anim    { opacity: 0; transform: translate(-50%, -50%) translateX(60vw) rotate(30deg); }
.slide.exit-right .content-anim { opacity: 0; transform: translateX(45vw); }
.slide.exit-right .ing-1 { opacity: 0; transform: rotate(-20deg) translateY(-110vh); }
.slide.exit-right .ing-2 { opacity: 0; transform: rotate(15deg)  translateY(-110vh); }
.slide.exit-right .ing-3 { opacity: 0; transform: rotate(-12deg) translateY(-110vh); }

/* ABOUT */
.about {
  position: relative; z-index: 2; background: #0d0a1e;
  padding: 130px 24px; text-align: center;
  display: flex; flex-direction: column; align-items: center;
}
.pill {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 8px 16px; border-radius: 999px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  font-size: 11px; letter-spacing: 0.22em; color: rgba(255,255,255,0.85);
}
.pill .dot { width: 6px; height: 6px; border-radius: 50%; background: #fff; }
.about-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(64px, 9vw, 140px); line-height: 0.95;
  margin: 28px 0 22px; letter-spacing: 0.01em;
}
.about-sub {
  max-width: 560px; font-size: 15px; line-height: 1.7;
  color: rgba(255,255,255,0.7); margin: 0 0 60px;
}
.stats {
  display: grid; grid-template-columns: repeat(3, 1fr);
  max-width: 680px; width: 100%;
  border-top: 1px solid rgba(255,255,255,0.1);
  border-bottom: 1px solid rgba(255,255,255,0.1);
  padding: 36px 0;
}
.stat { padding: 0 24px; border-right: 1px solid rgba(255,255,255,0.1); }
.stat:last-child { border-right: none; }
.stat-num { font-family: 'Bebas Neue', sans-serif; font-size: 64px; line-height: 1; }
.stat-label { font-size: 11px; letter-spacing: 0.22em; color: rgba(255,255,255,0.6); margin-top: 6px; }

/* SHOP */
.menu { position: relative; z-index: 2; background: #100c24; padding: 120px 40px; }
.menu-head {
  display: flex; justify-content: space-between; align-items: flex-end;
  gap: 40px; margin-bottom: 56px; flex-wrap: wrap;
}
.menu-head h2 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(56px, 7vw, 110px); line-height: 0.95; margin: 0;
  letter-spacing: 0.01em;
}
.menu-head p {
  font-size: 14px; line-height: 1.6; color: rgba(255,255,255,0.65);
  max-width: 320px; margin: 0; text-align: right;
}
.menu-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
@media (max-width: 1000px) { .menu-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 560px)  { .menu-grid { grid-template-columns: 1fr; } }

.bowl-card {
  position: relative; border-radius: 22px; min-height: 390px; overflow: hidden;
  padding: 24px; display: flex; flex-direction: column; justify-content: space-between;
  transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.bowl-card:hover { transform: translateY(-12px); }
.bowl-card:hover .card-bowl { transform: translate(-50%, -50%) scale(1.08); }
.card-label { font-size: 10px; letter-spacing: 0.22em; color: rgba(255,255,255,0.55); }
.card-name { font-size: 20px; font-weight: 600; margin-top: 6px; }
.card-flav { font-family: 'Bebas Neue', sans-serif; font-size: 12px; letter-spacing: 0.2em; color: rgba(255,255,255,0.4); margin-top: 4px; }
.card-bowl {
  position: absolute; left: 50%; top: 54%; width: 88%; height: auto;
  transform: translate(-50%, -50%);
  filter: drop-shadow(0 30px 30px rgba(0,0,0,0.4));
  transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  pointer-events: none;
}
.card-bottom { position: relative; z-index: 2; display: flex; justify-content: space-between; align-items: center; }
.card-price { font-family: 'Bebas Neue', sans-serif; font-size: 30px; }
.order-btn {
  font-size: 12px; font-weight: 500; letter-spacing: 0.05em;
  padding: 10px 18px; border-radius: 999px;
  background: rgba(255,255,255,0.95); color: #1c1840; border: none; cursor: pointer;
  transition: background 0.25s ease, transform 0.25s ease;
}
.order-btn:hover { background: #fff; transform: translateY(-1px); }

/* FOOTER */
.site-footer { position: relative; z-index: 2; background: #080613; padding: 56px 40px; border-top: 1px solid rgba(255,255,255,0.06); }
.footer-row { display: flex; justify-content: space-between; align-items: center; gap: 40px; flex-wrap: wrap; }
.foot-brand { font-weight: 600; letter-spacing: 0.18em; font-size: 16px; }
.foot-tag { font-size: 12px; color: rgba(255,255,255,0.5); margin: 6px 0 0; }
.foot-links { display: flex; gap: 28px; }
.foot-links a { color: rgba(255,255,255,0.7); font-size: 13px; text-decoration: none; transition: color 0.25s ease; }
.foot-links a:hover { color: #fff; }
.foot-copy { font-size: 12px; color: rgba(255,255,255,0.4); }

/* REVEAL */
.reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1); }
.reveal.visible { opacity: 1; transform: translateY(0); }
.reveal-d1 { transition-delay: 0.1s; }
.reveal-d2 { transition-delay: 0.2s; }
.reveal-d3 { transition-delay: 0.3s; }
.reveal-d4 { transition-delay: 0.4s; }

@media (max-width: 720px) {
  nav.site-nav { padding: 16px 18px; }
  .pill-nav { display: none; }
  .slide-content { left: 24px; right: 24px; bottom: 110px; }
  .slide-nav { right: 24px; bottom: 28px; }
  .menu { padding: 80px 20px; }
  .menu-head p { text-align: left; }
}
`;
