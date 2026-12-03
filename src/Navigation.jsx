import { useEffect, useRef, useState } from "react";

const links = [
  ["projects", "Projects"],
  ["about-me", "About"],
  ["education", "Education"],
  ["contact", "Contact"],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const toggle = useRef(null);
  const list = useRef(null);

  useEffect(() => {
    setInteractive(true);
    const mobile = matchMedia("(max-width: 700px)");
    function resetMenu() {
      if (mobile.matches && list.current.contains(document.activeElement))
        toggle.current.focus();
      setOpen(false);
    }
    mobile.addEventListener("change", resetMenu);
    return () => mobile.removeEventListener("change", resetMenu);
  }, []);

  function handleKey(event) {
    if (open && event.key === "Escape") {
      setOpen(false);
      toggle.current.focus();
    }
  }

  return (
    <header>
      <nav
        className="shell flex items-center justify-between gap-6"
        aria-label="Main navigation"
        onKeyDown={handleKey}
      >
        <a className="brand inline-flex items-center" href="#top">
          <b aria-hidden="true">hm.</b> Hrittik Maurya
        </a>
        <button
          ref={toggle}
          hidden={!interactive}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="section-links"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
        <ul
          ref={list}
          id="section-links"
          className="m-0 flex list-none items-center gap-6 p-0"
        >
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={"#" + id} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
