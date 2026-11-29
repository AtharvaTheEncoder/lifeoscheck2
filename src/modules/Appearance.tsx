import { useState } from "react";
import { Sun, Moon } from "lucide-react";
export function Appearance() {
  const [light, setLight] = useState(
    () => document.documentElement.dataset.theme === "light",
  );
  function change() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", light ? "#131313" : "#fbfaf7");
    try {
      localStorage.setItem("lifeos.theme", theme);
    } catch {
      /* In private browsing the selection still applies to the current tab. */
    }
    setLight(!light);
  }
  return (
    <>
      <div className="intro">
        <div>
          <h1>Settings</h1>
          <p>Make LifeOS feel like your own.</p>
        </div>
      </div>
      <section className="appearance">
        <h2 className="section-title">Appearance</h2>
        <div className="setting-row">
          <span className="mode-icon">{light ? <Sun /> : <Moon />}</span>
          <div>
            <strong>Light theme</strong>
            <p>{light ? "Light" : "Dark"} appearance is active.</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-label="Light theme"
            aria-checked={light}
            className="switch"
            onClick={change}
          >
            <span />
          </button>
        </div>
      </section>
    </>
  );
}
