import Toolkit from "./Toolkit.jsx";

export function Hero() {
  return (
    <section className="shell hero grid items-center" aria-labelledby="intro">
      <div className="hero-intro">
        <p className="label">Hrittik Maurya · Gorakhpur, India</p>
        <h1 id="intro">
          Full-stack
          <br />
          <em>developer.</em>
        </h1>
        <p className="lead">
          I build web apps for the people who use them — students finding
          mentors, librarians tracking loans, and hosts listing homes.
        </p>
        <div className="actions flex flex-wrap items-center gap-6">
          <a className="button" href="#projects">
            Explore projects <span aria-hidden="true">↓</span>
          </a>
          <a href="Assets/Hrittik_Maurya_Resume.pdf" download>
            Download résumé
          </a>
        </div>
        <a className="role-link" href="#contact">
          Open to full-stack roles and internships ↗
        </a>
      </div>
      <figure>
        <img
          src="Assets/profile.webp"
          alt="Portrait of Hrittik Maurya"
          fetchPriority="high"
        />
        <figcaption className="flex items-center justify-between gap-6">
          <a href="https://github.com/hrittik702">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/hrittik-maurya/">LinkedIn ↗</a>
        </figcaption>
      </figure>
    </section>
  );
}

export function About() {
  return (
    <section id="about-me" className="shell split about grid items-start">
      <div className="about-story max-w-[34rem]">
        <h2>
          About <em>me.</em>
        </h2>
        <p className="lead">
          I started by recreating web interfaces. Building Shelfwise took me
          behind the screen, from the form a librarian fills out to the MySQL
          records that keep track of a loan.
        </p>
        <p>
          I study Information Technology at Rajkiya Engineering College,
          Ambedkar Nagar. Alongside my web projects, I write up C++ solutions
          and explain how I arrived at them.
        </p>
        <p className="motto italic">“Learning is never done without errors.”</p>
        <a href="https://github.com/hrittik702/LeetCode-DSA">
          Read my C++ solutions ↗
        </a>
      </div>
      <div className="toolkit-panel rounded-[.65rem]">
        <h3 className="toolkit-title">My toolkit</h3>
        <Toolkit />
        <details className="activity">
          <summary>My GitHub activity</summary>
          <div className="stat-cards grid">
            <img
              loading="lazy"
              width="467"
              height="195"
              alt="GitHub contribution statistics for hrittik702"
              src="https://github-readme-stats-hrittik702.vercel.app/api?username=hrittik702&amp;show_icons=true&amp;theme=github_dark&amp;disable_animations=true&amp;count_private=true"
            />
            <img
              loading="lazy"
              width="300"
              height="165"
              alt="Most used languages in my GitHub repositories"
              src="https://github-readme-stats-hrittik702.vercel.app/api/top-langs/?username=hrittik702&amp;layout=compact&amp;theme=github_dark&amp;disable_animations=true"
            />
            <img
              loading="lazy"
              width="495"
              height="195"
              alt="GitHub contribution streak for hrittik702"
              src="https://streak-stats.demolab.com?user=hrittik702&amp;theme=github-dark-blue&amp;hide_border=true&amp;border_radius=0&amp;disable_animations=true"
            />
          </div>
          <a href="https://github.com/hrittik702">
            View my activity on GitHub ↗
          </a>
        </details>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="shell split grid">
      <h2>
        Education<em>.</em>
      </h2>
      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-dot"></div>
          <div className="timeline-content">
            <h3>B.Tech - Information Technology</h3>
            <h4>Rajkiya Engineering College, Ambedkar Nagar</h4>
            <p className="timeline-date">Sep 2024 - Sep 2028</p>
            <p>
              <strong>Grade:</strong> 7.68 CGPA
            </p>
            <p>
              <strong>Activities & Societies:</strong> Table Tennis | Software
              Development Club (SDC) | E-Cell REC ABN | Council of Students &
              Activities (CSA)
            </p>
          </div>
        </div>
        <div className="timeline-item">
          <div className="timeline-dot"></div>
          <div className="timeline-content">
            <h3>High School (12th, Math & Science)</h3>
            <h4>St. Xavier's Public School, Gorakhpur UP</h4>
            <p className="timeline-date">Jul 2021 - Mar 2023</p>
            <p>
              <strong>Grade:</strong> 88.4%
            </p>
            <p>
              <strong>Activities & Societies:</strong> Table Tennis & Football
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <footer id="contact" tabIndex="-1">
      <div className="shell">
        <p className="label">Full-stack opportunities</p>
        <h2>
          Get in <em>touch.</em>
        </h2>
        <p className="contact-copy">
          Hiring a full-stack developer or intern? I’d like to hear about your
          team and the application you’re building.
        </p>
        <div className="actions flex flex-wrap items-center gap-6">
          <a
            className="button"
            href="mailto:mmhrittik@gmail.com?subject=Developer%20opportunity%20for%20Hrittik"
          >
            Discuss a role ↗
          </a>
          <a href="Assets/Hrittik_Maurya_Resume.pdf" download>
            Download résumé
          </a>
        </div>
        <a className="email" href="mailto:mmhrittik@gmail.com">
          mmhrittik@gmail.com
        </a>
        <div className="footlinks flex flex-wrap items-center gap-6">
          <a href="https://www.linkedin.com/in/hrittik-maurya/">LinkedIn ↗</a>
          <a href="https://github.com/hrittik702">GitHub ↗</a>
          <a href="https://leetcode.com/u/hrittik702/">LeetCode ↗</a>
        </div>
      </div>
    </footer>
  );
}
