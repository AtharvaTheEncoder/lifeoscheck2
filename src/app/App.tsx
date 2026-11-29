import identity from "../../data/profile.json";
import { Appearance } from "../modules/Appearance";
import { useEffect, useRef, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import {
  Menu,
  PanelLeft,
  Search as SearchIcon,
  ChevronRight,
  X,
  Settings,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { sections } from "./navigation";
import { Sidebar } from "../components/Sidebar";
import { Modal } from "../components/Modal";
import { Search } from "../components/Search";
import { Dashboard } from "../modules/Dashboard";
import { SectionPage } from "../modules/SectionPage";

export function App() {
  const { pathname } = useLocation();
  const item = sections.find((s) => s.path === pathname) ?? sections[0];
  const [compact, setCompact] = useState(false);
  const [panel, setPanel] = useState<"menu" | "search" | "profile" | null>(
    null,
  );
  const main = useRef<HTMLElement>(null);
  const prev = useRef(pathname);
  const reduce = useReducedMotion();
  const close = () => setPanel(null);
  useEffect(() => {
    document.title = item.title + " · LifeOS";
    if (prev.current !== pathname) {
      main.current?.focus();
      window.scrollTo(0, 0);
      prev.current = pathname;
    }
  }, [item, pathname]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPanel((p) => (p === "search" ? null : "search"));
      }
    };
    const media = matchMedia("(min-width: 901px)");
    const resize = () => {
      if (media.matches) setPanel((p) => (p === "menu" ? null : p));
    };
    window.addEventListener("keydown", key);
    media.addEventListener("change", resize);
    return () => {
      window.removeEventListener("keydown", key);
      media.removeEventListener("change", resize);
    };
  }, []);
  const profile = () => setPanel("profile");
  return (
    <div className={"shell " + (compact ? "narrow" : "")}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <aside className="desktop-side">
        <Sidebar compact={compact} profile={profile} />
      </aside>
      <div className="work">
        <header>
          <button
            className="desktop-toggle"
            aria-label={compact ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!compact}
            onClick={() => setCompact(!compact)}
          >
            <PanelLeft size={19} />
          </button>
          <button
            className="mobile-toggle"
            aria-label="Open navigation"
            onClick={() => setPanel("menu")}
          >
            <Menu size={20} />
          </button>
          <nav className="crumb" aria-label="Breadcrumb">
            <Link to="/">LifeOS</Link>
            <ChevronRight size={13} />
            <span aria-current="page">{item.title}</span>
          </nav>
          <div className="header-right">
            <button
              className="search-trigger"
              onClick={() => setPanel("search")}
              aria-label="Search workspace"
            >
              <SearchIcon size={16} />
              <span>Search workspace</span>
              <kbd>⌘ K</kbd>
            </button>
            <button
              className="avatar"
              aria-label="Open profile"
              onClick={profile}
            >
              {identity.name.charAt(0)}
            </button>
          </div>
        </header>
        <main ref={main} tabIndex={-1} id="main">
          <motion.div
            key={pathname}
            initial={reduce ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Routes>
              {sections.map((s) => (
                <Route
                  key={s.path}
                  path={s.path}
                  element={
                    s.path === "/" ? (
                      <Dashboard />
                    ) : s.path === "/settings" ? (
                      <Appearance />
                    ) : (
                      <SectionPage item={s} />
                    )
                  }
                />
              ))}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </main>
      </div>
      {panel && (
        <Modal
          key={panel}
          label={
            panel === "menu"
              ? "Navigation"
              : panel === "search"
                ? "Workspace search"
                : "Profile"
          }
          drawer={panel === "menu"}
          close={close}
        >
          {panel === "menu" ? (
            <Sidebar close={close} profile={profile} />
          ) : panel === "search" ? (
            <Search close={close} />
          ) : (
            <div className="profile">
              <button
                className="profile-close"
                onClick={close}
                aria-label="Close profile"
              >
                <X size={18} />
              </button>
              <span className="avatar">{identity.name.charAt(0)}</span>
              <h2>{identity.name}</h2>
              <p>{identity.workspace}</p>
              <Link to="/settings" onClick={close}>
                <Settings size={16} /> Workspace settings
              </Link>
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}
