import identity from "../../data/profile.json";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronsUpDown, X } from "lucide-react";
import { groups, sections, type Section } from "../app/navigation";
interface Props {
  compact?: boolean;
  close?: () => void;
  profile: () => void;
}
export function Sidebar({ compact = false, close, profile }: Props) {
  const [tip, setTip] = useState<{ name: string; top: number } | null>(null);
  function link(s: Section) {
    const show = (el: HTMLElement) =>
      setTip({
        name: s.title,
        top: el.getBoundingClientRect().top + el.clientHeight / 2,
      });
    return (
      <NavLink
        key={s.path}
        end
        to={s.path}
        aria-label={s.title}
        onClick={() => {
          setTip(null);
          close?.();
        }}
        onMouseEnter={(e) => show(e.currentTarget)}
        onMouseLeave={() => setTip(null)}
        onFocus={(e) => show(e.currentTarget)}
        onBlur={() => setTip(null)}
      >
        <s.icon size={18} />
        <span className="nav-name">{s.title}</span>
      </NavLink>
    );
  }
  return (
    <div className={"side " + (compact ? "compact" : "")}>
      <div className="brand">
        <img src="/mark.svg" width="34" height="34" alt="" />
        <b>
          Life<span>OS</span>
        </b>
        {close && (
          <button onClick={close} aria-label="Close navigation">
            <X />
          </button>
        )}
      </div>
      <nav
        aria-label="Main navigation"
        className="nav-scroll"
        onScroll={() => setTip(null)}
      >
        {groups.map((g) => (
          <div className="nav-group" key={g}>
            <div className="group-name">{g}</div>
            {sections.filter((s) => s.group === g).map(link)}
          </div>
        ))}
      </nav>
      <div className="side-bottom">
        {link(sections[sections.length - 1])}
        <button
          className="identity"
          onClick={profile}
          aria-label={`Open ${identity.name}’s profile`}
        >
          <span className="avatar">{identity.name.charAt(0)}</span>
          <span className="identity-text">
            <strong>{identity.name}</strong>
            <small>{identity.workspace}</small>
          </span>
          <ChevronsUpDown size={14} />
        </button>
      </div>
      {compact && tip && (
        <span className="tooltip" role="tooltip" style={{ top: tip.top }}>
          {tip.name}
        </span>
      )}
    </div>
  );
}
