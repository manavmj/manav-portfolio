import React, { useRef, useState, useEffect } from "react";
import { ArrowRight, ArrowLeft, Download, Expand, X } from "lucide-react";
const groups = ["Professional Experience", "Education", "Leadership roles"];
const certificates = [
  [
    "oracle.webp",
    "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
    "Oracle University · 31 Oct 2025",
    "Valid through 31 Oct 2027",
  ],
  [
    "promptwars.png",
    "PromptWars Bhopal",
    "Google for Developers & Hack2skill · 18 Nov 2026",
    "Participation · Built and deployed an AI prototype at RICR, Bhopal",
  ],
  [
    "bootcamp.webp",
    "Build with AI Bootcamp, Bhopal",
    "Google for Developers & Hack2skill · 22 Oct 2026",
    "Participation · AI agents, workflows and generative AI integration",
  ],
  [
    "deloitte.webp",
    "Data Analytics Job Simulation",
    "Deloitte via Forage · 24 Aug 2026",
    "Completion · Data analysis and forensic technology",
  ],
];
function Gallery() {
  const [index, set] = useState(0),
    modal = useRef();
  const [file, title, issuer, info] = certificates[index];
  const move = (d) =>
    set((i) => (i + d + certificates.length) % certificates.length);
  return (
    <>
      <div className="proofs">
        {certificates.map(([src, label, by], i) => (
          <button
            key={src}
            onClick={() => {
              set(i);
              modal.current.showModal();
            }}
          >
            <img loading="lazy" src={"/certificates/" + src} alt="" />
            <span>
              {label} <Expand size={16} />
            </span>
            <em>{by}</em>
          </button>
        ))}
      </div>
      <dialog
        className="viewer"
        ref={modal}
        aria-label="Certificate gallery"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div>
          <button onClick={() => move(-1)} aria-label="Previous certificate">
            <ArrowLeft />
          </button>
          {index + 1} / 4
          <button onClick={() => move(1)} aria-label="Next certificate">
            <ArrowRight />
          </button>
          <button
            onClick={() => modal.current.close()}
            aria-label="Close gallery"
          >
            <X />
          </button>
        </div>
        <a
          href={"/certificates/" + file.replace(".png", ".pdf")}
          target="_blank"
          rel="noreferrer"
        >
          <img src={"/certificates/" + file} alt={title} />
        </a>
        <strong aria-live="polite">{title}</strong>
        <p>
          {issuer}
          <br />
          {info}
        </p>
        <a href={"/certificates/" + file.replace(".png", ".pdf")} download>
          Download original <Download size={16} />
        </a>
      </dialog>
    </>
  );
}
function Entry({ name, date, children }) {
  return (
    <div className="entry">
      <div>
        <h4>{name}</h4>
        <em>{date}</em>
      </div>
      {children}
    </div>
  );
}
export default function Journey() {
  const [current, set] = useState(0);
  useEffect(() => {
    function update() {
      set(
        groups.reduce(
          (n, g, i) =>
            document
              .getElementById(g.toLowerCase().replace(" ", "-"))
              .getBoundingClientRect().top <=
            innerHeight * 0.32
              ? i
              : n,
          0,
        ),
      );
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <section id="Journey">
      <div className="directory">
        <small>03 / Background</small>
        <h2>
          Journey<b>.</b>
        </h2>
        <div>
          {groups.map((g, i) => (
            <button
              key={g}
              aria-current={current === i ? "location" : undefined}
              onClick={() =>
                document
                  .getElementById(g.toLowerCase().replace(" ", "-"))
                  .scrollIntoView({
                    behavior: document.body.classList.contains("still")
                      ? "instant"
                      : "smooth",
                  })
              }
            >
              {g}
              <ArrowRight size={18} />
            </button>
          ))}
        </div>
        <a href="/ManavJain-Software.pdf" download>
          Software résumé <Download size={16} />
        </a>
      </div>
      <div className="chapters">
        <article id="professional-experience">
          <h3>Professional Experience</h3>
          <Entry name="NIT Hamirpur" date="Jun–Jul 2026">
            <strong>
              Research Intern · Artificial Intelligence and Computer Vision
            </strong>
            <p>National Institute of Technology Hamirpur, Himachal Pradesh</p>
            <p>
              I built a latency-aware RGB, thermal and LiDAR fusion framework
              using conditional GANs, modality-specific encoders and adaptive
              gates. PPO routed inputs between lightweight and deep processing
              paths.
            </p>
            <details>
              <summary>Datasets and evaluation</summary>
              <p>
                I tested on LLVIP, FLIR ADAS, KITTI-360 and nuScenes. I measured
                latency, FPS, PSNR, SSIM and mutual information, then used YOLO
                to evaluate precision, recall and mAP.
              </p>
            </details>
          </Entry>
          <Entry
            name="TechnoSoft Informatics Training & Development Centre"
            date="Oct–Nov 2025"
          >
            <strong>Java Web Developer Intern</strong>
            <p>Indore, Madhya Pradesh</p>
            <p>
              I developed backend modules for a live MBM Group project using
              Java, J2EE, Spring, Hibernate and relational databases as part of
              an Agile team.
            </p>
          </Entry>
        </article>
        <article id="education">
          <h3>Education</h3>
          <Entry name="Medicaps University" date="2023–Present">
            <strong>B.Tech in Computer Science Engineering · CGPA 8.28</strong>
            <p>Indore, Madhya Pradesh</p>
            <p>
              In my final year, I’m working across computer vision and Java
              backend development. I’m interested in software engineering and
              backend roles.
            </p>
          </Entry>
          <Entry name="Rishabh Convent School" date="2021–2023">
            Class XII · 87%
          </Entry>
          <Entry name="Choithram School, Manik Bagh" date="2019–2021">
            Class X · 88%
          </Entry>
          <details>
            <summary>Software projects · Urban & Co. and Mentora</summary>
            <p>
              <strong>Urban & Co.</strong> I built a retail desktop application
              in Java, Spring and Swing/JFrame for employee records, inventory
              and automated invoicing. I separated business logic, data handling
              and validation from the interface.
            </p>
            <p>
              <strong>Mentora.</strong> I built a Java/JSP mentorship platform
              with HTML and CSS. Students and mentors can sign in, find matches
              by expertise, schedule sessions, manage requests, track activity,
              communicate and share resources.
            </p>
          </details>
        </article>
        <article id="leadership-roles">
          <h3>Leadership roles</h3>
          <div className="roles">
            <img src="/rooftop.webp" alt="Manav Jain at dusk" loading="lazy" />
            <div>
              <Entry name="Overall Head">Entrepreneurship Cell</Entry>
              <Entry name="Executive Member">Advanced Studies Club</Entry>
              <p>Medicaps University</p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export function Certificates() {
  return (
    <section id="Certificates" className="chapters">
      <small>04 / Credentials</small>
      <h2>
        Certificates<b>.</b>
      </h2>{" "}
      <Gallery />
      <Entry name="Foundations in Generative AI">IBM SkillsBuild</Entry>
      <Entry name="Prompt Design in Vertex AI">Google Cloud</Entry>
      <Entry
        name="IBM Cybersecurity Analyst Professional Certificate"
        date="In progress"
      >
        IBM
      </Entry>
    </section>
  );
}
