const groups = [
  {
    name: "Languages",
    skills: [
      ["C++", "cplusplus-original.svg"],
      ["JavaScript", "javascript-original.svg"],
    ],
  },
  {
    name: "Front-end",
    skills: [
      ["HTML5", "html5-original.svg"],
      ["CSS3", "css3-original.svg"],
      ["React", "react-original.svg"],
      ["Tailwind CSS", "tailwindcss-original.svg"],
      ["Bootstrap", "bootstrap-original.svg"],
    ],
  },
  {
    name: "Back-end",
    skills: [
      ["Node.js", "nodejs-original-wordmark.svg"],
      ["Express.js", "express-original.svg"],
      ["Mongoose", "mongoose-original-wordmark.svg"],
    ],
  },
  {
    name: "Databases",
    skills: [
      ["MySQL", "mysql-original-wordmark.svg"],
      ["MongoDB", "mongodb-original-wordmark.svg"],
    ],
  },
  {
    name: "Environment & tools",
    skills: [
      ["Git", "git-original.svg"],
      ["GitHub", "github-original.svg"],
      ["Linux", "linux-original.svg"],
      ["Docker", "docker-original.svg"],
    ],
  },
];

export default function Toolkit() {
  return groups.map((group) => (
    <div className="tool-group" key={group.name}>
      <h4>{group.name}</h4>
      <ul className="skills m-0 flex list-none flex-wrap gap-2 p-0">
        {group.skills.map(([name, icon]) => (
          <li key={name}>
            <img
              src={`Assets/toolkit/${icon}`}
              alt=""
              width="30"
              height="30"
              loading="lazy"
            />
            {name}
          </li>
        ))}
      </ul>
    </div>
  ));
}
