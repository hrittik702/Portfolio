# 03 — Audience Profiles and User Journeys

## 1. Target Audience Matrix

| Audience | Primary Goals | Expected Information | Likely Entry Points | Key Credibility Indicators | Desired Actions | Usability Risks to Avoid |
| --- | --- | --- | --- | --- | --- | --- |
| **1. Technical Recruiters** | Qualify role fit, stack match, graduation timeline, and availability within **30–60 seconds** | Clear role title (`Full-Stack Developer`), core stack, top 2–3 real projects, college/graduation (`2028`), résumé PDF, location/relocation openness, email | `/` (from LinkedIn, job application, or PDF link), `/resume` | Consistent résumé ↔ website facts, clean polish, working live demos, clear contact path | View/download `/resume`, scan featured projects, copy email or click `mailto:` / LinkedIn | Intro animations delaying text, hidden navigation, outdated PDF résumé (`TD-01`), unclear graduation year |
| **2. Hiring Managers** | Evaluate end-to-end ownership, engineering maturity, problem-solving, and team readiness in **2–4 minutes** | How systems were architected (`React` + `Express` + `MySQL`/`MongoDB`/`Firebase`), schema/auth decisions, trade-offs, solo vs. team scope, club/project leadership | `/`, `/projects/:slug`, `/resume` | Honest trade-off discussions, real UI screenshots (no fake profile mocks), clean GitHub repos | Read 1–2 `/projects/:slug` case studies, inspect GitHub source, reach out for interview | Shallow 2-sentence project blurbs, buzzword padding, missing live demo or walkthrough |
| **3. Senior Software Engineers** | Inspect code quality, system design depth, algorithmic foundations, and technical taste | Data models, ER/request-flow diagrams, API/middleware design, error handling, `C++` DSA reasoning, and the portfolio's own DOM/performance discipline | `/projects/:slug`, GitHub profile referral, `/about` | Fast page loads, zero console/layout bugs, concrete schema/query explanations, readable source repos | Dive into `/projects/:slug` architecture diagrams, inspect `LeetCode-DSA` & app repos | Scroll-hijacking, laggy cursor gimmicks, superficial architecture claims |
| **4. Open-Source Collaborators** | Assess stack overlap, code hygiene, documentation habits, and active technical interests | Languages/tools (`React`, `Node.js`, `C++`, `Linux`, `Git`), repository structure, active builds, contribution interests | GitHub profile link -> `/`, `/projects`, `/about` | Well-documented repos, clear project status badges, active GitHub history without broken widgets | Explore `/projects`, visit GitHub repos, connect via GitHub/email | Broken external GitHub stat cards (`TD-13`), unlabeled prototype/archived repos |
| **5. Research Collaborators & Faculty** | Understand research problem formulation, ML/DL methodology, rigor, and collaboration ethics | Problem context (air-pollution sensor missingness), ML/CNN/Transformer time-series pipeline, evaluation metrics, limitations, current status, team attribution | `/research`, `/research/:slug`, `/about` | Accurate terminology, clear separation of ongoing vs. published results, proper team credit, ethical data framing | Read `/research/:slug` methodology & architecture diagram, initiate academic/research email | Overclaiming unpublished results, leaking unapproved dataset/team details, burying research under web clones |

---

## 2. Core Design Rule: Progressive Depth Without Friction

1. **Fast Lane (Recruiter 45-Second Path):** Zero mandatory scroll traps. From `/` above the fold, a visitor immediately sees identity, stack summary, availability, `Explore Case Studies`, and `Résumé` (both in the Hero and persistent top header).
2. **Deep Lane (Engineer & Researcher Path):** Dedicated `/projects/:slug` and `/research/:slug` pages hold interactive architecture diagrams, schema breakdowns, and experimental methodology—keeping `/` focused and fast while rewarding technical curiosity.

---

## 3. User Journey Diagrams

```mermaid
flowchart LR
    subgraph Entry["Likely Entry Points"]
        E1["Job Application / LinkedIn"]
        E2["GitHub Profile / Repo"]
        E3["Academic / Research Link"]
    end

    E1 --> Home["/ (Homepage Hero & Featured Work)"]
    E2 --> Home
    E2 --> ProjDetail["/projects/:slug (Case Study)"]
    E3 --> ResIndex["/research (Research Overview)"]

    Home -->|"Fast Scan (<45s)"| Resume["/resume (Inline View + PDF Download)"]
    Home -->|"Inspect Engineering"| ProjDetail
    Home -->|"Explore All Builds"| ProjIndex["/projects (Filterable Catalog)"]
    Home -->|"Check ML/Time-Series Work"| ResDetail["/research/:slug (Study Breakdown)"]
    Home -->|"DSA & Story"| About["/about (Bio, C++/DSA, Timeline)"]

    ProjIndex --> ProjDetail
    ResIndex --> ResDetail

    Resume --> Convert["Action: Copy Email / Mailto / LinkedIn"]
    ProjDetail --> Convert
    ProjDetail -->|"Verify Code"| GH["External: GitHub Repo / Live Demo"]
    ResDetail --> Convert
    About --> Convert
```

---

## 4. Critical Journey Safeguards

- **Direct Deep-Link Entry:** Visitors landing directly on `/projects/shelfwise`, `/research/air-pollution-imputation`, or `/resume` receive full prerendered HTML, route-specific Open Graph cards, persistent global navigation back to `/`, and immediate theme resolution without flashing.
- **Graceful Dead-End Prevention:** Every case study (`/projects/:slug`) ends with adjacent project navigation (`Next Project`) + contact/résumé strip; every external demo link clearly indicates if an app is hosted on cold-start free-tier infrastructure or represented via verified interactive walkthroughs.
