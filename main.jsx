import React, {
  useState as state,
  useEffect,
  useRef,
  lazy,
  Suspense,
} from "react";
import { createRoot } from "react-dom/client";
import { motion, useScroll } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Download,
  Copy,
  Check,
  X,
  Pause,
  Play,
  Plus,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, skills } from "./data";
import Journey from "./Journey";
import "@fontsource-variable/manrope";
import "./style.css";
gsap.registerPlugin(ScrollTrigger);
const Stage = lazy(() => import("./Stage"));
const chapters = ["Intro", "Work", "Journey", "Skills", "Contact"],
  email = "manavrahuljain@gmail.com";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const available = !!document.createElement("canvas").getContext("webgl2");
const resume = (
  <a className="resume" href="/ManavJain.pdf" download>
    Résumé <Download size={16} />
  </a>
);
function Portrait() {
  return (
    <div
      className="art"
      onPointerMove={(e) => {
        if (!document.body.classList.contains("still"))
          gsap.to(".portrait", {
            rotationY: (e.clientX / innerWidth - 0.72) * 24,
            rotationX: (0.5 - e.clientY / innerHeight) * 12,
          });
      }}
      onPointerLeave={() =>
        gsap.to(".portrait", { rotationX: 0, rotationY: 0 })
      }
    >
      <div className="sun" />
      <svg
        className="portrait"
        viewBox="480 85 650 815"
        role="img"
        aria-label="Manav Jain smiling"
      >
        <defs>
          <clipPath id="cut">
            <path d="M515 900 L542 760 522 749 531 636 554 513 Q559 485 590 478 L680 449 694 423 723 410 721 393 Q702 380 703 352 Q686 303 706 310 L707 246 Q700 204 748 172 Q799 129 853 173 Q900 197 889 279 L889 305 Q912 292 890 349 L879 363 862 395 862 412 895 415 920 456 1024 506 Q1070 523 1086 678 L1103 780 1071 794 1083 900 995 900 992 803 977 795 986 900 613 900 624 763 619 767 607 900Z" />
          </clipPath>
        </defs>
        <image
          href="/portrait.webp"
          width="1600"
          height="900"
          clipPath="url(#cut)"
        />
      </svg>
      <svg className="orbit" viewBox="0 0 600 600">
        <path
          d="M59 505 C164 596 711 189 562 120"
          fill="none"
          stroke="currentColor"
        />
        <circle cx="477" cy="315" r="5" />
      </svg>
      <Plus className="cross" strokeWidth={1} />
      <small>FIG. 01 &nbsp; / &nbsp; MJ</small>
    </div>
  );
}
function Preview({ p, i, open }) {
  const [x, set] = state(50),
    img = import.meta.glob("./media/*.webp", {
      eager: true,
      import: "default",
    })["./media/" + p[7] + ".webp"];
  return (
    <button
      className="preview"
      aria-label={"Explore " + p[0]}
      onClick={open}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        set((100 * (e.clientX - r.left)) / r.width);
      }}
    >
      {img ? (
        <img src={img} alt={p[0]} />
      ) : (
        <svg viewBox="0 0 800 600" aria-hidden="true">
          {Array.from({ length: 55 }, (_, j) => (
            <g
              key={j}
              transform={
                "translate(400 300) rotate(" + (j - 27) * (x / 65 + 1) + ")"
              }
              stroke="currentColor"
              fill="none"
            >
              {i === 0 ? (
                <ellipse rx={300 - j * 3} ry={75 + j * 2} />
              ) : i === 1 ? (
                <path
                  d={
                    "M-410 " +
                    (j * 5 - 120) +
                    " Q-150 -400 0 0 T410 " +
                    (120 - j * 5)
                  }
                />
              ) : i === 2 ? (
                <rect
                  x={-240 + j * 3}
                  y={-155 + j * 2}
                  width={480 - 6 * j}
                  height={310 - j * 4}
                  rx="20"
                />
              ) : (
                <path
                  transform={"scale(" + (1 - j / 75) + ")"}
                  d="M-72 -245H72V-72H245V72H72V245H-72V72H-245V-72H-72Z"
                />
              )}
            </g>
          ))}
        </svg>
      )}
      <span>{p[5]}</span>
    </button>
  );
}
function App() {
  const [active, chapter] = state(0),
    [paused, pause] = state(reduced.matches),
    [small, resize] = state(innerWidth < 850),
    [index, slide] = state(0),
    [skill, select] = state("Python"),
    [project, show] = state(null),
    [copied, copy] = state(false);
  const { scrollYProgress } = useScroll(),
    dialog = useRef(),
    pin = useRef();
  const flat = paused || small;
  useEffect(() => {
    const update = () => {
      resize(innerWidth < 850);
      chapter(
        chapters.reduce(
          (a, c, i) =>
            document.getElementById(c).getBoundingClientRect().top <=
            innerHeight * 0.42
              ? i
              : a,
          0,
        ),
      );
    };
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  useEffect(() => {
    document.body.classList.toggle("still", paused);
    const ctx = gsap.context(() => {
      if (!flat) {
        pin.current = gsap.to(".track", {
          xPercent: -75,
          ease: "none",
          scrollTrigger: {
            trigger: "#Work",
            start: "top top",
            pin: true,
            scrub: 0.55,
            end: () => "+=" + innerWidth * 3,
            invalidateOnRefresh: true,
            onUpdate: (s) => slide(Math.round(s.progress * 3)),
          },
        }).scrollTrigger;
      }
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => ctx.revert();
  }, [flat, paused]);
  useEffect(() => {
    if (project) {
      dialog.current.showModal();
      document.body.style.overflow = "hidden";
    } else document.body.style.overflow = "";
  }, [project]);
  const go = (i) =>
    window.scrollTo({
      top:
        i === 1 && !flat
          ? pin.current.start
          : document.getElementById(chapters[i]).getBoundingClientRect().top +
            scrollY,
      behavior: paused ? "instant" : "smooth",
    });
  const matches = projects.filter(
    (p, i) =>
      p[2].split(" · ").includes(skill) ||
      (i === 0 &&
        ["Machine Learning", "Deep Learning", "GANs"].includes(skill)) ||
      (i === 2 && skill === "Java") ||
      (i < 2 && skill === "GitHub"),
  );
  return (
    <>
      <div className={"stage " + (active ? "dim" : "")}>
        {!flat && available && (navigator.hardwareConcurrency || 8) > 2 ? (
          <Suspense>
            <Stage />
          </Suspense>
        ) : (
          <div className="rings" />
        )}
      </div>
      <header>
        <button className="logo" onClick={() => go(0)}>
          MJ<b>.</b>
        </button>
        <nav>
          {chapters.map((c, i) => (
            <button
              key={c}
              aria-current={active === i ? "location" : undefined}
              onClick={() => go(i)}
            >
              {c}
            </button>
          ))}
          <motion.div style={{ scaleX: scrollYProgress }} />
        </nav>
        {resume}
      </header>
      <main>
        <section id="Intro">
          <article>
            <small>
              <i /> INDORE, INDIA
            </small>
            <motion.h1
              initial={paused ? false : { opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75 }}
            >
              Manav
              <br /> Jain<b>.</b>
            </motion.h1>
            <h2>AI & Computer Vision Engineer</h2>
            <p>
              Final-year B.Tech student in Computer Science
              <br className="desktop" /> Engineering at Medicaps University.
            </p>
          </article>
          <Portrait />
          <footer>
            <button onClick={() => go(1)}>
              <ArrowDown /> Scroll to explore
            </button>
            <button onClick={() => pause(!paused)}>
              {paused ? <Play /> : <Pause />} Motion {paused ? "off" : "on"}
            </button>
          </footer>
        </section>
        <section id="Work">
          <div className="track">
            {projects.map((p, i) => (
              <article
                className="slide"
                key={p[0]}
                inert={!flat && index !== i}
              >
                <div>
                  <small>
                    02 / SELECTED WORK &nbsp; — &nbsp; 0{i + 1} OF 04
                  </small>
                  <h2>{p[0]}</h2>
                  <h3>{p[1]}</h3>
                  <p>{p[2]}</p>
                  <button className="cta" onClick={() => show(p)}>
                    View case study <ArrowUpRight />
                  </button>
                </div>
                <Preview {...{ p, i }} open={() => show(p)} />
              </article>
            ))}
          </div>
          {!flat && (
            <aside>
              {[ArrowLeft, ArrowRight].map((Icon, i) => (
                <button
                  key={i}
                  aria-label={i ? "Next project" : "Previous project"}
                  disabled={i ? index === 3 : index === 0}
                  onClick={() =>
                    window.scrollTo({
                      top:
                        pin.current.start + (index + (i ? 1 : -1)) * innerWidth,
                      behavior: "smooth",
                    })
                  }
                >
                  <Icon />
                </button>
              ))}
            </aside>
          )}
        </section>
        <Journey />
        <section id="Skills">
          <small>04 / TOOLKIT</small>
          <h2>
            Skills<b>.</b>
          </h2>
          <div className="lens">
            <div>
              {Object.entries(skills).map(([label, list]) => (
                <div key={label}>
                  <small>{label}</small>
                  {list.split("|").map((s) => (
                    <button
                      key={s}
                      aria-pressed={skill === s}
                      onClick={() => select(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              ))}
            </div>
            <div aria-live="polite">
              <small>Selected skill</small>
              <h3>{skill}</h3>
              {matches.map((p) => (
                <button key={p[0]} onClick={() => show(p)}>
                  {p[0]} <ArrowUpRight />
                </button>
              ))}
              {matches.includes(projects[0]) && skill !== "GitHub" && (
                <button
                  onClick={() => {
                    document
                      .getElementById("professional-experience")
                      .scrollIntoView({ block: "start" });
                  }}
                >
                  NIT Hamirpur <ArrowUpRight />
                </button>
              )}
              {!matches.length && (
                <p>
                  {skill === "Google Cloud"
                    ? "Prompt Design in Vertex AI · Google Cloud"
                    : "Listed in my technical toolkit. No specific project is attributed in my résumé."}
                </p>
              )}
            </div>
          </div>
        </section>
        <section id="Contact">
          <small>05 / CONTACT</small>
          <h2>
            Let’s talk<b>.</b>
          </h2>
          <div>
            <a href={"mailto:" + email}>{email}</a>
            <button
              aria-label="Copy email"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(email);
                  copy(true);
                  setTimeout(() => copy(false), 2000);
                } catch {
                  prompt("Copy email", email);
                }
              }}
            >
              {copied ? (
                <>
                  <Check />
                  Copied
                </>
              ) : (
                <Copy />
              )}
            </button>
          </div>
          <p>
            Indore, Madhya Pradesh, India &nbsp; / &nbsp;{" "}
            <a href="tel:+919993168083">+91 99931 68083</a>
          </p>
          <div>
            {[
              "https://github.com/manavmj",
              "https://linkedin.com/in/manavvjainn",
            ].map((url, i) => (
              <a
                key={url}
                href={url}
                onPointerMove={(e) => {
                  if (!flat) {
                    let r = e.currentTarget.getBoundingClientRect();
                    gsap.to(e.currentTarget, {
                      x: (e.clientX - r.left - r.width / 2) * 0.35,
                      y: (e.clientY - r.top - r.height / 2) * 0.5,
                    });
                  }
                }}
                onPointerLeave={(e) => gsap.to(e.currentTarget, { x: 0, y: 0 })}
              >
                {i ? "LinkedIn" : "GitHub"} <ArrowUpRight />
              </a>
            ))}
            {resume}
          </div>
        </section>
      </main>
      <dialog
        ref={dialog}
        onClose={() => show(null)}
        onClick={(e) => {
          if (e.target === dialog.current) e.target.close();
        }}
      >
        {project && (
          <article>
            <button aria-label="Close" onClick={() => dialog.current.close()}>
              <X />
            </button>
            <small>Project notes</small>
            <h3>{project[0]}</h3>
            <strong>{project[1]}</strong>
            <p>{project[3]}</p>
            <blockquote>{project[5]}</blockquote>
            <p>{project[4]}</p>
            <p>{project[2]}</p>
            {project[6] && (
              <a href={project[6]}>
                GitHub <ArrowUpRight />
              </a>
            )}
            {project === projects[1] && (
              <a href="https://vayu-ai-1.ai.studio/">
                Live demo <ArrowUpRight />
              </a>
            )}
          </article>
        )}
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
