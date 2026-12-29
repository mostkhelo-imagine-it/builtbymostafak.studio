import { useState, useEffect, useRef } from "react";
import { NavLink, Link } from "react-router-dom";
import { useLocale } from "../i18n";

/* The language switcher is hidden for now at Mostafa's request (29 Dec 2026).
 * The Arabic pages are still built and reachable at /ar. Set this back to true
 * to show the English/Arabic button again. */
const SHOW_LANGUAGE_SWITCH = false;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { t, href, alternateHref, locale } = useLocale();
  const burgerRef = useRef(null);
  const closeRef = useRef(null);
  const menuRef = useRef(null);

  /* While the mobile menu is open: Escape closes it, Tab stays inside it, and
   * the page behind does not scroll. Focus returns to the menu button after. */
  useEffect(() => {
    if (!open) return;
    const burger = burgerRef.current;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !menuRef.current) return;
      const items = menuRef.current.querySelectorAll("a, button");
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      burger?.focus();
    };
  }, [open]);

  const items = [
    { to: href("/"), label: t.ui.nav.home, end: true },
    { to: href("/work"), label: t.ui.nav.work },
    { to: href("/services"), label: t.ui.nav.services },
    { to: href("/notes"), label: t.ui.nav.notes },
    { to: href("/about"), label: t.ui.nav.about },
    { to: href("/contact"), label: t.ui.nav.contact },
  ];

  return (
    <>
      <nav className="bmk-nav">
        <Link to={href("/")} className="bmk-logo" aria-label={t.ui.homeAria}>
          <img src="/assets/wordmark.png" alt="builtbymostafaK© Creative Studio" />
        </Link>

        <div className="bmk-links">
          {items.map((it) => (
            <NavLink key={it.to} to={it.to} end={it.end} className="bmk-link">
              {it.label}
            </NavLink>
          ))}
          {SHOW_LANGUAGE_SWITCH && (
            <Link
              to={alternateHref}
              className="bmk-link bmk-lang"
              lang={locale === "ar" ? "en" : "ar"}
              aria-label={t.ui.switchLabel}
            >
              {t.ui.switchTo}
            </Link>
          )}
        </div>

        <button
          ref={burgerRef}
          className="bmk-burger"
          onClick={() => setOpen(true)}
          aria-label={t.ui.openMenu}
          aria-expanded={open}
          aria-controls="bmk-mobile-menu"
        >
          ≡
        </button>
      </nav>

      {open && (
        <div
          id="bmk-mobile-menu"
          ref={menuRef}
          className="bmk-mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.ui.menu}
        >
          <button
            ref={closeRef}
            className="bmk-mobile-close"
            onClick={() => setOpen(false)}
            aria-label={t.ui.closeMenu}
          >
            ×
          </button>
          {items.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              end={it.end}
              className="bmk-link serif"
              style={{ fontSize: 24 }}
              onClick={() => setOpen(false)}
            >
              {it.label}
            </NavLink>
          ))}
          {SHOW_LANGUAGE_SWITCH && (
            <Link
              to={alternateHref}
              className="bmk-link bmk-lang"
              lang={locale === "ar" ? "en" : "ar"}
              style={{ fontSize: 18, marginTop: 12 }}
              onClick={() => setOpen(false)}
            >
              {t.ui.switchTo}
            </Link>
          )}
        </div>
      )}
    </>
  );
}
