const projects = [
  {
    name: "Spotify Clone",
    image_path: "./Assets/projects/spotify.png",
    github: "https://github.com/hrittik702/Spotify-Clone",
    live: "https://spotify-hrittik.vercel.app",
  },
  {
    name: "Google Antigravity",
    image_path: "./Assets/projects/Antigravity.png",
    github: "https://github.com/hrittik702/Clone-Google-Antigravity.git",
    live: "https://google-antigravity-psi.vercel.app/",
  },
  {
    name: "Portfolio",
    image_path: "./Assets/projects/portfolio.png",
    github: "https://github.com/hrittik702/Portfolio",
    live: "https://portfolio-hrittik.vercel.app",
  },
];

const container = document.getElementById("project-container");
container.innerHTML = "";

projects.forEach((project) => {
  projectCard = `
    <div class="project-card">
      <h2>${project.name}</h2>
      <img src=${project.image_path}>
      <br>
      <a href="${project.github}" target="_blank">GitHub</a>
      <br>
      <a href="${project.live}" target="_blank">Live Demo</a>
    </div>
  `;
  container.insertAdjacentHTML("beforeend", projectCard);
});
