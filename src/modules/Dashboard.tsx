import identity from "../../data/profile.json";
import { Link } from "react-router-dom";
import { CalendarDays, PencilLine, ChevronRight } from "lucide-react";
import { sections, groups, quickPaths } from "../app/navigation";
export function Dashboard() {
  const today = new Intl.DateTimeFormat(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());
  return (
    <>
      <div className="intro">
        <div>
          <h1>Hey, {identity.name}!</h1>
          <p>Here’s your day at a glance.</p>
        </div>
        <span className="date">
          <CalendarDays size={16} />
          {today}
        </span>
      </div>
      <Link className="daybook" to="/daily-log">
        <div className="day-copy">
          <span className="label">
            <PencilLine size={15} /> Daily log
          </span>
          <h2>How was your day?</h2>
          <p>Capture the highlights while they’re fresh.</p>
          <span className="day-action">
            Open daily log <ChevronRight size={15} />
          </span>
        </div>
        <img src="/daybook.svg" alt="" />
      </Link>
      <section>
        <h2 className="section-title">Quick access</h2>
        <div className="shortcuts">
          {quickPaths.map((path) => {
            const s = sections.find((s) => s.path === path)!;
            return (
              <Link className={"shortcut " + s.color} to={path} key={path}>
                <div className="shortcut-icons">
                  <s.icon size={23} />
                  <ChevronRight size={15} />
                </div>
                <strong>{s.title}</strong>
                <small>{s.description}</small>
              </Link>
            );
          })}
        </div>
      </section>
      <section>
        <h2 className="section-title">Your workspace</h2>
        <div className="directory">
          {groups.map((g, i) => (
            <section key={g} className="collection">
              <div className="collection-head">
                <i className={["violet", "mint", "amber"][i]} />
                <h3>{g}</h3>
              </div>
              {sections
                .filter((s) => s.group === g && s.path !== "/")
                .map((s) => (
                  <Link to={s.path} key={s.path}>
                    <span className={"mini " + s.color}>
                      <s.icon size={15} />
                    </span>
                    {s.title}
                    <ChevronRight size={14} />
                  </Link>
                ))}
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
